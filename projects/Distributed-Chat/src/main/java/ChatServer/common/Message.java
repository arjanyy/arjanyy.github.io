package ChatServer.common;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

//Kjo klase perfaqeson nje mesazh qe dergohet midis klientit dhe serverit
public class Message implements Serializable {

    //ID per serializim (per komunikim ne rrjet)
    private static final long serialVersionUID = 1L;

    //Tipi i mesazhit (p.sh. TEXT, JOIN, LEAVE)
    private MessageType type;

    //Emri i derguesit
    private String sender;

    //Permbajtja e mesazhit
    private String content;

    //Dhoma ku dergohet mesazhi
    private String room;

    //Koha kur eshte krijuar mesazhi
    private String timestamp;

    //Konstruktor kryesor per krijimin e nje mesazhi
    public Message(MessageType type, String sender, String content, String room) {
        this.type = type;
        this.sender = sender;
        this.content = content;
        this.room = room;

        //Vendos automatikisht kohen aktuale ne format HH:mm:ss
        this.timestamp = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("HH:mm:ss"));
    }

    //Konstruktor per mesazhe nga serveri
    public Message(MessageType type, String content) {
        this(type, "SERVER", content, null);
    }

    //Metoda per marrjen e tipit te mesazhit
    public MessageType getType() {
        return type;
    }

    //Metoda per marrjen e derguesit
    public String getSender() {
        return sender;
    }

    //Metoda per marrjen e permbajtjes
    public String getContent() {
        return content;
    }

    //Metoda per marrjen e dhomes
    public String getRoom() {
        return room;
    }

    //Metoda per marrjen e kohes
    public String getTimestamp() {
        return timestamp;
    }

    //Paraqitja e mesazhit si tekst
    @Override
    public String toString() {
        return "[" + timestamp + "] " + sender + ": " + content;
    }
}