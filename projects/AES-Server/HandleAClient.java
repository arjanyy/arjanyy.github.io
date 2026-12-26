import java.io.EOFException;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.net.Socket;
import java.net.SocketException;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.concurrent.Semaphore;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

/**
 * Një instancë e kësaj klase punon në një Thread të veçantë dhe i shërben
 * vetëm një klienti, për gjithë kohëzgjatjen e lidhjes së tij.
 */
public class HandleAClient implements Runnable {

    private static final int IV_LENGTH = 12;      // 12 bajt = madhësia standarde e IV-së për GCM
    private static final int TAG_LENGTH_BITS = 128; // gjatësia e etiketës së autentikimit të GCM

    // SecureRandom është thread-safe, prandaj mund të ndahet mes të gjitha thread-eve.
    private static final SecureRandom RANDOM = new SecureRandom();

    private final Socket socket;
    private final SecretKey secretKey;   // çelësi sekret, i përcaktuar në server
    private final Semaphore slots;       // lejet për klientët aktivë (sfida opsionale)

    public HandleAClient(Socket socket, SecretKey secretKey, Semaphore slots) {
        this.socket = socket;
        this.secretKey = secretKey;
        this.slots = slots;
    }

    @Override
    public void run() {
        String client = socket.getRemoteSocketAddress().toString();
        String threadName = Thread.currentThread().getName();

        // try-with-resources mbyll rrjedhat dhe socket-in automatikisht kur përfundon komunikimi
        try (Socket s = socket;
             ObjectOutputStream out = new ObjectOutputStream(s.getOutputStream())) {

            // Rëndësishme: së pari krijojmë ObjectOutputStream dhe e bëjmë flush(),
            // pastaj ObjectInputStream. Klienti bën të njëjtën gjë, ndryshe të dy presin njëri-tjetrin (deadlock).
            out.flush();
            try (ObjectInputStream in = new ObjectInputStream(s.getInputStream())) {
                in.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter(
                    "maxdepth=8;EncryptionRequest;!*"));

                // Përshëndetje: i tregojmë klientit se lidhja u pranua.
                send(out, new EncryptionResponse("Lidhja u pranua. Mund te dergoni tekste.", "READY"));

                // Një klient mund të dërgojë shumë kërkesa në të njëjtën lidhje.
                while (true) {
                    Object obj = in.readObject();  // bllokon vetëm këtë thread, jo klientët e tjerë

                    EncryptionResponse response;
                    if (obj instanceof EncryptionRequest) {
                        EncryptionRequest request = (EncryptionRequest) obj;
                        response = process(request);
                    } else {
                        response = new EncryptionResponse(null, "ERROR: objekt i papritur");
                    }
                    send(out, response);
                }
            }
        } catch (EOFException e) {
            // Klienti e mbylli lidhjen normalisht (dalje ose shkëputje) - nuk është gabim.
            System.out.println("[" + threadName + "] Klienti " + client + " u shkeput.");
        } catch (SocketException e) {
            System.out.println("[" + threadName + "] Lidhja me " + client + " u nderpre: " + e.getMessage());
        } catch (IOException | ClassNotFoundException e) {
            System.out.println("[" + threadName + "] Gabim me " + client + ": " + e);
        } finally {
            // Çlirojmë vendin që ky klient zinte, që një klient tjetër të mund të lidhet.
            slots.release();
            System.out.println("[" + threadName + "] Vend i lire. Vende te lira: " + slots.availablePermits());
        }
    }

    /** Përpunon një kërkesë: validon, enkripton dhe krijon përgjigjen. */
    private EncryptionResponse process(EncryptionRequest request) {
        String text = request.getText();
        if (text == null || text.isEmpty()) {
            return new EncryptionResponse(null, "ERROR: teksti eshte bosh");
        }
        try {
            return new EncryptionResponse(encrypt(text), "OK");
        } catch (Exception e) {
            return new EncryptionResponse(null, "ERROR: enkriptimi deshtoi (" + e.getClass().getSimpleName() + ")");
        }
    }

    /**
     * Enkripton tekstin me AES/GCM/NoPadding dhe një IV të ri e unik për çdo enkriptim.
     * Rezultati = Base64( IV (12 bajt) + teksti i enkriptuar + etiketa GCM ).
     * IV-ja vendoset në fillim sepse nevojitet për dekriptim, dhe nuk është sekret.
     */
    private String encrypt(String plainText) throws Exception {
        byte[] iv = new byte[IV_LENGTH];
        RANDOM.nextBytes(iv);

        // Cipher nuk është thread-safe, prandaj krijojmë një të ri për çdo kërkesë.
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, secretKey, new GCMParameterSpec(TAG_LENGTH_BITS, iv));
        byte[] cipherBytes = cipher.doFinal(plainText.getBytes(StandardCharsets.UTF_8));

        byte[] result = new byte[iv.length + cipherBytes.length];
        System.arraycopy(iv, 0, result, 0, iv.length);
        System.arraycopy(cipherBytes, 0, result, iv.length, cipherBytes.length);

        return Base64.getEncoder().encodeToString(result);
    }

    private void send(ObjectOutputStream out, EncryptionResponse response) throws IOException {
        out.writeObject(response);
        out.flush();
        // reset() harron objektet e dërguara më parë; pa të, ObjectOutputStream mban referenca
        // dhe memoria rritet pa fund në lidhje të gjata.
        out.reset();
    }
}
