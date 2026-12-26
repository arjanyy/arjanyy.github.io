package ChatServer.server;

import ChatServer.common.Message;
import ChatServer.common.MessageType;

import java.io.*;
import java.net.Socket;

//Secili klient ne server trajtohet nga nje thread i vecante (ClientHandler)
//kjo lejon komunikim paralel me shume kliente
public class ClientHandler extends Thread {

    private Socket socket;
    private ChatServer server;
    private ObjectInputStream in;
    private ObjectOutputStream out;

    private String username;
    private String currentRoom; //dhoma aktuale ku ndodhet useri

    public ClientHandler(Socket socket, ChatServer server) {
        this.socket = socket;
        this.server = server;
    }

    @Override
    public void run() {
        try {
            //krijimi i input dhe output stream per komunikim me klientin
            out = new ObjectOutputStream(socket.getOutputStream());
            out.flush();
            in = new ObjectInputStream(socket.getInputStream());
            in.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter(
                "maxdepth=8;ChatServer.common.Message;ChatServer.common.MessageType;java.lang.Enum;!*"));

            //Hapi i pare: login
            if (!doLogin()) {
                socket.close();
                return;
            }

            //Loopi kryesor i cii lexon vazhdimisht mesazhe nga klienti
            while (true) {
                Object obj = in.readObject();
                if (obj instanceof Message) {
                    handleMessage((Message) obj);
                }
            }

        } catch (Exception e) {
            //kur klienti shkeputet apo ndonje gabim
            System.out.println("Client disconnected: " + username);
        } finally {
            cleanup();
        }
    }

    //Menaxhimi i procesit te login
    private boolean doLogin() throws IOException, ClassNotFoundException {
        while (true) {
            Object obj = in.readObject();
            if (!(obj instanceof Message)) continue;

            Message msg = (Message) obj;
            if (msg.getType() != MessageType.LOGIN) continue;

            String name = msg.getSender().trim();

            // validimi i usernameit, nuk duhet te jete bosh
            if (name.isEmpty()) {
                sendMessage(new Message(MessageType.LOGIN_FAILED, "Username cannot be empty."));
                continue;
            }

            //kontrollon nese username eshte i zene nga nje user tjeter
            if (server.isUsernameTaken(name)) {
                sendMessage(new Message(MessageType.LOGIN_FAILED,
                        "Username '" + name + "' is already taken!"));
                continue;
            }

            //Pranimi i userit ne server
            username = name;
            server.addClient(this);
            //dergon mesazh tek klienti
            sendMessage(new Message(MessageType.LOGIN_SUCCESS,
                    "SERVER", "Welcome " + username + "!", null));
            //dergon listen e dhomave
            sendRoomList();
            System.out.println("User logged in: " + username);
            return true;
        }
    }

    //Dergon mesazhet tek handler i duhur
    private void handleMessage(Message msg) {
        switch (msg.getType()) {
            case CREATE_ROOM:
                handleCreateRoom(msg.getContent());
                break;
            case JOIN_ROOM:
                handleJoinRoom(msg.getContent());
                break;
            case LEAVE_ROOM:
                handleLeaveRoom();
                break;
            case CHAT_MESSAGE:
                handleChat(msg);
                break;
            case ROOM_LIST:
                sendRoomList();
                break;
            case USER_LIST:
                sendUserList();
                break;
            case DISCONNECT:
                cleanup();
                break;
            default:
                sendMessage(new Message(MessageType.ERROR, "Unknown command."));
        }
    }

    private void handleCreateRoom(String roomName) {
        if (roomName == null || roomName.trim().isEmpty()) {
            sendMessage(new Message(MessageType.ROOM_ERROR, "Room name cannot be empty."));
            return;
        }
        roomName = roomName.trim();

        if (server.roomExists(roomName)) {
            sendMessage(new Message(MessageType.ROOM_ERROR,
                    "Room '" + roomName + "' already exists!"));
            return;
        }

        //dil nga dhoma aktuale fillimisht
        leaveCurrentRoom();

        ChatRoom room = server.createRoom(roomName);
        room.addMember(this);
        currentRoom = roomName;

        sendMessage(new Message(MessageType.ROOM_CREATED, "SERVER",
                "Room '" + roomName + "' created!", roomName));
        server.broadcastRoomList();
    }

    private void handleJoinRoom(String roomName) {
        if (roomName == null || roomName.trim().isEmpty()) {
            sendMessage(new Message(MessageType.ROOM_ERROR, "Room name cannot be empty."));
            return;
        }
        roomName = roomName.trim();

        ChatRoom room = server.getRoom(roomName);
        if (room == null) {
            sendMessage(new Message(MessageType.ROOM_ERROR,
                    "Room '" + roomName + "' does not exist."));
            return;
        }

        if (roomName.equals(currentRoom)) {
            sendMessage(new Message(MessageType.ROOM_ERROR,
                    "You are already in this room!"));
            return;
        }

        leaveCurrentRoom();
        room.addMember(this);
        currentRoom = roomName;

        sendMessage(new Message(MessageType.ROOM_JOINED, "SERVER",
                "Joined room '" + roomName + "'.", roomName));
        sendUserList();
    }

    //largohet nga dhoma aktuale
    private void handleLeaveRoom() {
        if (currentRoom == null) {
            sendMessage(new Message(MessageType.ROOM_ERROR, "You are not in any room."));
            return;
        }
        leaveCurrentRoom();
        sendMessage(new Message(MessageType.ROOM_LEFT, "SERVER", "You left the room.", null));
    }

    //Menaxhon mesazhet e chatit brenda dhomes
    private void handleChat(Message msg) {
        if (currentRoom == null) {
            sendMessage(new Message(MessageType.ERROR,
                    "Join a room first! Use the join button."));
            return;
        }
        ChatRoom room = server.getRoom(currentRoom);
        if (room == null) {
            sendMessage(new Message(MessageType.ERROR, "Your room doesn't exist anymore."));
            currentRoom = null;
            return;
        }

        //Vendos mesazhin ne queue te dhomes
        room.putMessage(new Message(MessageType.BROADCAST,
                username, msg.getContent(), currentRoom));
    }

    //Largohet nga dhoma aktuale ne menyre te sigurt
    private void leaveCurrentRoom() {
        if (currentRoom != null) {
            ChatRoom room = server.getRoom(currentRoom);
            if (room != null) {
                room.removeMember(this);
            }
            currentRoom = null;
        }
    }

    //Dergon listen e dhomave tek klienti
    private void sendRoomList() {
        String data = server.getRoomListData();
        sendMessage(new Message(MessageType.ROOM_LIST, "SERVER", data, null));
    }

    //Dergon listen e userave online
    private void sendUserList() {
        String data = String.join(",", server.getAllUsernames());
        sendMessage(new Message(MessageType.USER_LIST, "SERVER", data, null));
    }

    // synchronized ashtuqe mesazhet te mos perzihen
    public synchronized void sendMessage(Message msg) {
        try {
            out.writeObject(msg);
            out.flush();
            out.reset();
        } catch (IOException e) {
            System.out.println("Could not send to " + username);
        }
    }

    //Pastron resurset dhe heq klientin nga sereveri
    private void cleanup() {
        leaveCurrentRoom();
        if (username != null) {
            server.removeClient(this);
            System.out.println("Removed user: " + username);
        }
        try {
            socket.close();
        } catch (IOException e) {
            //injoro
        }
    }

    public String getUsername()    { return username; }
    public String getCurrentRoom() { return currentRoom; }
}
