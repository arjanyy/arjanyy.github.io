import ChatServer.client.ChatClient;
import ChatServer.common.*;
import java.util.concurrent.*;
import static ChatServer.common.MessageType.*;

public class ChatTest {
    static class User implements AutoCloseable {
        final BlockingQueue<Message> messages = new LinkedBlockingQueue<>();
        final ChatClient client = new ChatClient(messages::add, () -> {});

        User(String name) throws Exception {
            if (!client.connect("localhost", 12345)) throw new AssertionError("Connection failed");
            client.sendLogin(name);
            await(LOGIN_SUCCESS);
        }

        Message await(MessageType type) throws Exception {
            Message msg;
            while ((msg = messages.poll(4, TimeUnit.SECONDS)) != null)
                if (msg.getType() == type) return msg;
            throw new AssertionError("Missing " + type);
        }

        public void close() { client.disconnect(); }
    }

    public static void main(String[] args) throws Exception {
        String room = "demo" + System.nanoTime();
        try (User a = new User("demoA"); User b = new User("demoB")) {
            a.client.sendCreateRoom(room);
            a.await(ROOM_CREATED);
            b.client.sendJoinRoom(room);
            b.await(ROOM_JOINED);
            a.client.sendChatMessage("Hello");
            Message msg = b.await(BROADCAST);
            if (!"Hello".equals(msg.getContent()) || !"demoA".equals(msg.getSender()))
                throw new AssertionError("Wrong message");
            b.client.sendLeaveRoom();
            b.await(ROOM_LEFT);
        }
        System.out.println("PASS login, create, join, message and leave");
    }
}
