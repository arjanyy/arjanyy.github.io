# Distributed Chat

Projekt i [Arjanit Gojanit](https://github.com/arjanyy) për programimin e shpërndarë me JavaFX dhe TCP. Klientët zgjedhin emra unikë, krijojnë dhoma dhe shkëmbejnë mesazhe në kohë reale.

## Si ta provosh

Përdor JDK 17 ose më të ri dhe Maven 3.9. Nga dosja e projektit, në terminalin e parë ndërto aplikacionin dhe nis serverin.

```bash
mvn compile
java -cp target/classes ChatServer.server.ChatServer
```

Hap dy terminale të tjera në të njëjtën dosje. Në secilin nis një dritare të klientit.

```bash
mvn javafx:run
```

Mbaj adresën `localhost` dhe portin `12345`. Përdor dy emra të ndryshëm dhe shtyp **Connect**. Hyr në dhomën **general** nga të dyja dritaret ose krijo një dhomë me **+ Create Room**. Shkruaj një mesazh dhe kontrollo nëse mbërrin te klienti tjetër.

## Testi automatik

Kur serveri është aktiv, ekzekuto komandën më poshtë. Testi lidh dy klientë, krijon një dhomë, verifikon dërguesin dhe përmbajtjen e mesazhit dhe kontrollon daljen nga dhoma.

```bash
java -cp target/classes tests/ChatTest.java
```

Ky demonstrim dëgjon vetëm në kompjuterin lokal. Emrat e përdoruesve vlejnë për seancën aktuale. Komunikimi TCP është pa TLS, ndaj përdor mesazhe shembull.
