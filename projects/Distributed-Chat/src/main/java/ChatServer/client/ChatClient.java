package ChatServer.client;

import ChatServer.common.Message;
import ChatServer.common.MessageType;

import java.io.*;
import java.net.Socket;
import java.util.function.Consumer;

//Pjesa e rrjetit të klientit, menaxhon lidhjen, dërgimin dhe marrjen e mesazheve
public class ChatClient {

    private Socket socket;
    private ObjectOutputStream out;
    private ObjectInputStream in;

    private String username;
    private String currentRoom;
    private boolean connected = false;

    //Callback qe perdoret per te derguar mesazhet e pranuara ne GUI
    private Consumer<Message> onMessage;
    //Callback qe thirret kur klienti shkeput lidhjen me serverin
    private Runnable onDisconnect;

    public ChatClient(Consumer<Message> onMessage, Runnable onDisconnect) {
        this.onMessage = onMessage;
        this.onDisconnect = onDisconnect;
    }

    //Metoda per lidhje me serverin ne IP dhe port te dhene
    public boolean connect(String host, int port) {
        try {
            socket = new Socket(host, port);
            //Output stream duhet te krijohet para input stream per shmangie te deadlock
            out = new ObjectOutputStream(socket.getOutputStream());
            out.flush();
            in = new ObjectInputStream(socket.getInputStream());
            in.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter(
                "maxdepth=8;ChatServer.common.Message;ChatServer.common.MessageType;java.lang.Enum;!*"));
            connected = true;

            //Fillon thread qe degjon vazhdimisht mesazhet nga serveri
            startReceiver();
            return true;

        } catch (IOException e) {
            System.out.println("Cannot connect: " + e.getMessage());
            return false;
        }
    }

    //Thread qe pranon mesazhe ne menyre te vazhdueshme (blocking)
    private void startReceiver() {
        Thread receiverThread = new Thread(() -> {
            while (connected) {
                try {
                    Object obj = in.readObject();
                    //Kontrollo nese objekti eshte Message
                    if (obj instanceof Message) {
                        Message msg = (Message) obj;
                        //Perditeson gjendjen lokale(room, etj.)
                        updateState(msg);
                        //Dergo mesazhin ne GUI per shfaqje
                        onMessage.accept(msg);
                    }
                } catch (Exception e) {
                    //Nese ndodh ndonje error lidhja konsiderohet e mbyllur
                    if (connected) {
                        connected = false;
                        onDisconnect.run();
                    }
                    break;
                }
            }
        });
        receiverThread.setDaemon(true); //nuk e bllokon mbylljen e aplikacionnit
        receiverThread.start();
    }

    //Perditeson gjendjen e klientit sipas mesazhit te serverit
    private void updateState(Message msg) {
        if (msg.getType() == MessageType.ROOM_JOINED ||
                msg.getType() == MessageType.ROOM_CREATED) {
            currentRoom = msg.getRoom();//ruan dhomen aktuale
        } else if (msg.getType() == MessageType.ROOM_LEFT) {
            currentRoom = null;//largohet nga dhoma
        }
    }

    //Dergon username ne server per login
    public void sendLogin(String username) {
        this.username = username;
        send(new Message(MessageType.LOGIN, username, "", null));
    }

    //Dergon mesazh chat ne dhomen aktuale
    public void sendChatMessage(String content) {
        send(new Message(MessageType.CHAT_MESSAGE, username, content, currentRoom));
    }

    //Krijon nje dhome te re
    public void sendCreateRoom(String roomName) {
        send(new Message(MessageType.CREATE_ROOM, username, roomName, null));
    }

    //Bashkohet ne nje dhome ekzistuese
    public void sendJoinRoom(String roomName) {
        send(new Message(MessageType.JOIN_ROOM, username, roomName, null));
    }

    //Largon klientin nga dhoma aktuale
    public void sendLeaveRoom() {
        send(new Message(MessageType.LEAVE_ROOM, username, "", null));
    }

    //Kerkon listen e dhomave nga serveri
    public void requestRoomList() {
        send(new Message(MessageType.ROOM_LIST, username, "", null));
    }

    //Kerkon listen e userave online
    public void requestUserList() {
        send(new Message(MessageType.USER_LIST, username, "", null));
    }

    //Mbyll lidhjen me serverin
    public void disconnect() {
        connected = false;
        try {
            if (socket != null) socket.close();
        } catch (IOException e) {
            //Injorohet sepse lidhja po mbyllet gjithsesi
        }
    }

    //Metode e perbashket per dergimin e mesazheve drejt serverit
    //synchronized siguron qe nuk shkruhet nga shume thread ne te njejten kohe
    private synchronized void send(Message msg) {
        try {
            out.writeObject(msg);
            out.flush();
            out.reset(); //pastron cache tek object stream
        } catch (IOException e) {
            System.out.println("Send error: " + e.getMessage());
        }
    }

    public String getUsername()    { return username; }
    public String getCurrentRoom() { return currentRoom; }
    public boolean isConnected()   { return connected; }
}
