package ChatServer.server;


import ChatServer.common.Message;
import ChatServer.common.MessageType;

import java.io.IOException;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

//Serveri kryesor i sistemit te chat-it
//menaxhon klientet, dhomat dhe komunikimin global
public class ChatServer {

    private static final int PORT = 12345;

    //HashMap qe mban te gjithe klientet aktive sipas username
    //synchronized perdoret ne metoda per thread safety
    private HashMap<String, ClientHandler> clients = new HashMap<>();

    // HashMap per dhoma
    private HashMap<String, ChatRoom> rooms = new HashMap<>();

    public static void main(String[] args) {
        new ChatServer().startServer();
    }

    //Starton serverin dhe pret lidhje nga klientet
    public void startServer() {
        System.out.println("Server starting on port " + PORT + "...");

        //Krijohet nje dhome default ku klientet mund te hyn
        rooms.put("general", new ChatRoom("general"));
        System.out.println("Default room 'general' created.");

        try (ServerSocket serverSocket = new ServerSocket(PORT, 50, java.net.InetAddress.getLoopbackAddress())) {
            System.out.println("Server is running! Waiting for clients...");

            while (true) {
                //Pranon klient te ri
                Socket clientSocket = serverSocket.accept();
                System.out.println("New client connected: " + clientSocket.getInetAddress());

                //Secili klient trajtohet ne thread te vecante
                ClientHandler handler = new ClientHandler(clientSocket, this);
                handler.start();
            }
        } catch (IOException e) {
            System.out.println("Server error: " + e.getMessage());
        }
    }

    //Kontrollon nese username eshte i zene nga nje klient tjeter
    // synchronized ashtuqe dy threada te mso hyjne ne te njejten kohe
    public synchronized boolean isUsernameTaken(String username) {
        return clients.containsKey(username.toLowerCase());
    }

    //Shton klient te ri ne server
    public synchronized void addClient(ClientHandler handler) {
        clients.put(handler.getUsername().toLowerCase(), handler);
        System.out.println("Total clients: " + clients.size());
    }

    //Largon nje klient nga serveri dhe i njofton te tjeret
    public synchronized void removeClient(ClientHandler handler) {
        if (handler.getUsername() != null) {
            clients.remove(handler.getUsername().toLowerCase());
            //Njoftimi qe klienti u largua
            broadcastServerMessage(handler.getUsername() + " has disconnected.");
        }
    }

    //Merr klientin sispas usernameit
    public synchronized ClientHandler getClient(String username) {
        return clients.get(username.toLowerCase());
    }

    //Kthen listen e te gjithe userave online
    public synchronized List<String> getAllUsernames() {
        List<String> names = new ArrayList<>();
        for (ClientHandler h : clients.values()) {
            names.add(h.getUsername());
        }
        return names;
    }

    //Kontrollon nese nje dhome eshte ekzistente
    public synchronized boolean roomExists(String roomName) {
        return rooms.containsKey(roomName.toLowerCase());
    }

    //Krijon nje dhome te re ne server
    public synchronized ChatRoom createRoom(String roomName) {
        ChatRoom room = new ChatRoom(roomName);
        rooms.put(roomName.toLowerCase(), room);
        System.out.println("Room created: " + roomName);
        return room;
    }

    //Merr nje dhome sipas emrit
    public synchronized ChatRoom getRoom(String roomName) {
        if (roomName == null) return null;
        return rooms.get(roomName.toLowerCase());
    }

    //Kthen formation "room1:2,room2:0,..." per GUI
    public synchronized String getRoomListData() {
        StringBuilder sb = new StringBuilder();
        for (ChatRoom room : rooms.values()) {
            if (sb.length() > 0) sb.append(",");
            sb.append(room.getName()).append(":").append(room.getMemberCount());
        }
        return sb.toString();
    }

    //Dergo listen e perditesuar te dhomave te te gjithe klientet
    public synchronized void broadcastRoomList() {
        String data = getRoomListData();
        Message msg = new Message(MessageType.ROOM_LIST, "SERVER", data, null);
        for (ClientHandler h : clients.values()) {
            h.sendMessage(msg);
        }
    }

    //Dergo njoftim te gjithe klienteve
    public synchronized void broadcastServerMessage(String text) {
        Message msg = new Message(MessageType.SERVER_INFO, text);
        for (ClientHandler h : clients.values()) {
            h.sendMessage(msg);
        }
    }
}