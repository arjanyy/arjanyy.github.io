import java.io.*;
import java.net.Socket;
import java.util.Base64;

public class ServerTest {
    static int port;
    static class Client implements AutoCloseable {
        final Socket socket;
        final ObjectOutputStream out;
        final ObjectInputStream in;

        Client(String status) throws Exception {
            socket = new Socket("localhost", port);
            socket.setSoTimeout(4000);
            out = new ObjectOutputStream(socket.getOutputStream());
            in = new ObjectInputStream(socket.getInputStream());
            if (!status.equals(read().getStatus())) throw new AssertionError(status);
        }

        EncryptionResponse read() throws Exception {
            return (EncryptionResponse) in.readObject();
        }

        void request() throws Exception {
            out.writeObject(new EncryptionRequest("demo", "Test"));
            out.flush();
            EncryptionResponse r = read();
            if (!"OK".equals(r.getStatus()) || Base64.getDecoder().decode(r.getEncryptedText()).length != 32)
                throw new AssertionError("Unexpected response");
        }

        public void close() throws IOException { socket.close(); }
    }

    public static void main(String[] args) throws Exception {
        port = args.length == 0 ? 8000 : Integer.parseInt(args[0]);
        try (Client a = new Client("READY"); Client b = new Client("READY")) {
            try (Client c = new Client("READY"); Client busy = new Client("BUSY")) {
                a.request();
                b.request();
                c.request();
            }
            b.request();
            Thread.sleep(300);
            try (Client next = new Client("READY")) { next.request(); }
        }
        System.out.println("PASS READY/BUSY, requests and reconnect");
    }
}
