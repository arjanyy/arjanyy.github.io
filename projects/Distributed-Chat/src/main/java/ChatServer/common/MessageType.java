package ChatServer.common;

import java.io.Serializable;

//Enum qe definon te gjitha tipet e mesazheve ne sistem
public enum MessageType implements Serializable {

    //Kerkese per hyrje ne sistem
    LOGIN,

    //Hyrja ne sistem eshte e suksesshme
    LOGIN_SUCCESS,

    //Hyrja ne sistem ka deshtuar
    LOGIN_FAILED,

    //Kerkese per krijim te nje dhome te re
    CREATE_ROOM,

    //Kerkese per hyrje ne nje dhome ekzistuese
    JOIN_ROOM,

    //Kerkese per dalje nga dhoma
    LEAVE_ROOM,

    //Konfirmim qe dhoma u krijua
    ROOM_CREATED,

    //Konfirmim qe u be hyrja ne dhome
    ROOM_JOINED,

    //Konfirmim qe u be dalja nga dhoma
    ROOM_LEFT,

    //Gabim i lidhur me dhomat
    ROOM_ERROR,

    //Lista e dhomave ekzistuese
    ROOM_LIST,

    //Mesazh normal chat-i nga nje perdorues
    CHAT_MESSAGE,

    //Mesazh qe dergohet per te gjithe perdoruesit
    BROADCAST,

    //Lista e perdoruesve ne sistem ose ne dhome
    USER_LIST,

    //Nje perdorues i ri u bashkua
    USER_JOINED,

    //Nje perdorues u largua
    USER_LEFT,

    //Informacion nga serveri
    SERVER_INFO,

    //Mesazh gabimi i pergjithshem
    ERROR,

    //Nderprerje e lidhjes
    DISCONNECT
}