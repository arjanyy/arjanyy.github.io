package ChatServer.server;

import ChatServer.common.Message;
import ChatServer.common.MessageType;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.LinkedBlockingQueue;

//ChatRoom mban klientet dhe menaxhon mesazhet per nje dhome
public class ChatRoom {

    private String name;

    //Queue bllokuese per mesazhe (producer-consumer)
    //mesazhet hyn ketu dhe procesohen nga nje thread i vecante
    private LinkedBlockingQueue<Message> messageQueue;

    //Lista e klienteve qe jane pjese e kesaj dhome
    //synchronized perdoret per te shmangur probleme ne multi-thread
    private List<ClientHandler> members;

    //Flag qe kontrollon nese dispatcher thread duhet te vazhdoj
    private boolean running = true;

    public ChatRoom(String name) {
        this.name = name;
        this.messageQueue = new LinkedBlockingQueue<>();
        this.members = new ArrayList<>();

        // Thread i dedikuar qe merr mesazhe nga queue dhe i shperndan
        Thread dispatcherThread = new Thread(() -> {
            while (running) {
                try {
                    //take() eshte blocking, pret deri sa te vije mesazh(pa polling)
                    Message msg = messageQueue.take();
                    //sapo merret mesazhi dergohet te te gjithe anetaret
                    sendToAllMembers(msg);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    break;
                }
            }
        });
        dispatcherThread.setDaemon(true); //nuk bllokon shutdown te serverit
        dispatcherThread.start();
    }

    //Dergon nje mesazh te te gjithe klienteve ne dhome
    //synchronized siguron qe lista e members eshte e sigurt
    private synchronized void sendToAllMembers(Message msg) {
        for (ClientHandler client : members) {
            client.sendMessage(msg);
        }
    }

    //Shton nje klient ne dhome dhe njofton te tjeret
    public synchronized void addMember(ClientHandler handler) {
        members.add(handler);

        //Njoftim qe nje user u bashkua ne dhome
        putMessage(new Message(MessageType.USER_JOINED, "SERVER",
                handler.getUsername() + " joined the room.", name));
    }

    //Heq nje klient nga dhoma dhe njofton te tjeret
    public synchronized void removeMember(ClientHandler handler) {
        members.remove(handler);

        //Njoftim qe perdoruesi u largua
        putMessage(new Message(MessageType.USER_LEFT, "SERVER",
                handler.getUsername() + " left the room.", name));
    }

    //Vendos mesazh ne queue per tu procesuar nga dispatcher thread
    public void putMessage(Message msg) {
        try {
            messageQueue.put(msg); //blocking nese queue eshte full
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    //Kontrollon nese nje klient eshte pjese e dhomes
    public synchronized boolean hasMember(ClientHandler handler) {
        return members.contains(handler);
    }

    //Kthen numrin e anetareve ne nje dhome
    public synchronized int getMemberCount() {
        return members.size();
    }

    //Kthen emrat e te gjithe anetareve
    public synchronized List<String> getMemberNames() {
        List<String> names = new ArrayList<>();
        for (ClientHandler h : members) {
            names.add(h.getUsername());
        }
        return names;
    }

    //Merr emrin e dhomes
    public String getName() {
        return name;
    }

    //Ndalon ekzekutimin e dispatcher thread
    public void stop() {
        running = false;
    }
}