import java.io.IOException;
import java.io.ObjectOutputStream;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.concurrent.Semaphore;

import javax.crypto.SecretKey;
import javax.crypto.KeyGenerator;

/**
 * Serveri AES për shumë klientë.
 * Pranon lidhje me ServerSocket në një cikël while dhe për çdo klient nis një Thread të ri (HandleAClient).
 * Semaphore kufizon numrin e klientëve aktivë në MAX_CLIENTS.
 *
 * Nisja:  java AESServer [porti]
 */
public class AESServer {

    private static final int DEFAULT_PORT = 8000;
    private static final int MAX_CLIENTS = 3;

    public static void main(String[] args) {
        int port = DEFAULT_PORT;
        if (args.length > 0) {
            port = Integer.parseInt(args[0]);
        }

        try {
            KeyGenerator generator = KeyGenerator.getInstance("AES");
            generator.init(256);
            SecretKey key = generator.generateKey();
            Semaphore slots = new Semaphore(MAX_CLIENTS);

            try (ServerSocket serverSocket = new ServerSocket(port, 50, java.net.InetAddress.getLoopbackAddress())) {
                System.out.println("Serveri AES u nis ne portin " + port
                        + " (maksimumi " + MAX_CLIENTS + " klienta aktive).");

                int clientNo = 1;
                while (true) {
                    Socket socket = serverSocket.accept();  // pret një klient të ri

                    // tryAcquire() nuk bllokon: nëse nuk ka vend të lirë kthen false menjëherë.
                    if (slots.tryAcquire()) {
                        System.out.println("Klient i ri #" + clientNo + ": " + socket.getRemoteSocketAddress()
                                + " | vende te lira: " + slots.availablePermits());
                        Thread t = new Thread(new HandleAClient(socket, key, slots), "Klienti-" + clientNo);
                        t.start();
                        clientNo++;
                    } else {
                        System.out.println("Serveri eshte i zene. Refuzohet " + socket.getRemoteSocketAddress());
                        rejectBusy(socket);
                    }
                }
            }
        } catch (Exception e) {
            System.out.println("Serveri u ndal: " + e);
        }
    }

    /** I dërgon klientit njoftimin "BUSY" dhe e mbyll lidhjen, pa krijuar thread. */
    private static void rejectBusy(Socket socket) {
        try (Socket s = socket;
             ObjectOutputStream out = new ObjectOutputStream(s.getOutputStream())) {
            out.writeObject(new EncryptionResponse(
                    "Serveri eshte i zene (maksimumi " + MAX_CLIENTS + " klienta aktive). Provoni perseri me vone.",
                    "BUSY"));
            out.flush();
        } catch (IOException e) {
            System.out.println("Nuk u dergua njoftimi BUSY: " + e.getMessage());
        }
    }
}
