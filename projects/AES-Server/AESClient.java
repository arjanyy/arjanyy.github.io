import java.io.EOFException;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.net.Socket;
import java.util.Scanner;

/**
 * Klienti AES (konsol).
 * Lidhet një herë me serverin dhe mund të dërgojë shumë tekste në të njëjtën lidhje.
 *
 * Nisja:  java AESClient [host] [port]      (parazgjedhja: localhost 8000)
 */
public class AESClient {

    private static final String EXIT_COMMAND = "/exit";

    public static void main(String[] args) {
        String host = args.length > 0 ? args[0] : "localhost";
        int port = args.length > 1 ? Integer.parseInt(args[1]) : 8000;

        Scanner scanner = new Scanner(System.in);

        // try-with-resources: socket-i dhe rrjedhat mbyllen automatikisht në fund
        try (Socket socket = new Socket(host, port);
             ObjectOutputStream out = new ObjectOutputStream(socket.getOutputStream())) {

            out.flush();  // së pari output + flush, pastaj input (shih shpjegimin te HandleAClient)
            try (ObjectInputStream in = new ObjectInputStream(socket.getInputStream())) {
                in.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter(
                    "maxdepth=8;EncryptionResponse;!*"));

                // Përshëndetja e serverit: READY (pranuar) ose BUSY (serveri është i zënë).
                EncryptionResponse hello = (EncryptionResponse) in.readObject();
                if ("BUSY".equals(hello.getStatus())) {
                    System.out.println("[SERVERI] " + hello.getEncryptedText());
                    return;
                }
                System.out.println("[SERVERI] " + hello.getEncryptedText());

                System.out.print("Shkruani identifikuesin e klientit (p.sh. K1): ");
                String clientId = scanner.nextLine().trim();
                if (clientId.isEmpty()) {
                    clientId = "ANONIM";
                }

                // Cikli: dërgojmë tekste të tjera pa krijuar lidhje të re.
                while (true) {
                    System.out.print("\nShkruani tekstin per enkriptim (" + EXIT_COMMAND + " per dalje): ");
                    String text = scanner.nextLine();
                    if (text.trim().equalsIgnoreCase(EXIT_COMMAND)) {
                        System.out.println("Dalje nga klienti.");
                        break;
                    }

                    out.writeObject(new EncryptionRequest(clientId, text));
                    out.flush();
                    out.reset();

                    EncryptionResponse response = (EncryptionResponse) in.readObject();
                    System.out.println("Teksti origjinal : " + text);
                    System.out.println("Rezultati Base64 : " + response.getEncryptedText());
                    System.out.println("Statusi          : " + response.getStatus());
                }
            }
        } catch (EOFException e) {
            System.out.println("Serveri e mbylli lidhjen.");
        } catch (IOException e) {
            System.out.println("Nuk u arrit lidhja me serverin (" + host + ":" + port + "): " + e.getMessage());
        } catch (ClassNotFoundException e) {
            System.out.println("Klasa e pritur nuk u gjet: " + e.getMessage());
        }
    }
}
