# Server AES për shumë klientë (Java Console)

Projekt i [Arjanit Gojanit](https://github.com/arjanyy). Demonstrim lokal me JDK 17 ose më të ri. Përdor vetëm tekste shembull. Serveri e merr tekstin nëpërmjet TCP pa TLS dhe më pas e enkripton.

Kapitulli 33 · Networking in Java

## Skedarët

| Skedari | Roli |
|---|---|
| `EncryptionRequest.java` | Objekt `Serializable`: `clientId`, `text` (klient → server) |
| `EncryptionResponse.java` | Objekt `Serializable`: `encryptedText`, `status` (server → klient) |
| `AESServer.java` | `ServerSocket`, cikli `while`, një `Thread` për klient, `Semaphore(3)` |
| `HandleAClient.java` | `Runnable` që i shërben një klienti; enkripton me AES/GCM/NoPadding |
| `AESClient.java` | Klienti në konsol; një lidhje, shumë tekste |

## Kompilimi dhe nisja

```bash
javac -encoding UTF-8 *.java

# Terminali 1
java AESServer            # porti parazgjedhur: 8000

# Terminalet 2, 3, 4
java AESClient            # host: localhost, port: 8000
```

Dalja nga klienti: shkruani `/exit`.

## Si funksionon

1. Serveri pret me `serverSocket.accept()` në një cikël `while (true)`.
2. Nëse `Semaphore.tryAcquire()` jep `true`, nis `new Thread(new HandleAClient(...))`.
   Përndryshe i dërgon klientit `EncryptionResponse(..., "BUSY")` dhe e mbyll lidhjen.
3. `HandleAClient` lexon me `readObject()` në një cikël, enkripton dhe kthen `EncryptionResponse`.
4. Kur klienti shkëputet, `readObject()` hedh `EOFException`; thread-i përfundon, socket-i mbyllet dhe
   `finally` bën `release()` të lejes së semaforit. Klientët e tjerë nuk preken.

## Formati i rezultatit (AES/GCM)

`encryptedText = Base64( IV[12 bajt] + ciphertext + etiketa GCM[16 bajt] )`

IV-ja gjenerohet rastësisht (`SecureRandom`) për çdo enkriptim, prandaj i njëjti tekst jep rezultat
të ndryshëm çdo herë. IV-ja vendoset në fillim të rezultatit sepse `EncryptionResponse` ka vetëm dy
fusha dhe IV-ja nevojitet për dekriptim (nuk është sekret).

Çelësi AES-256 gjenerohet në memorie në çdo nisje të serverit.

## Statuset

| Status | Kuptimi |
|---|---|
| `READY` | Përshëndetje: lidhja u pranua |
| `BUSY` | Serveri ka tashmë 3 klientë aktivë |
| `OK` | Teksti u enkriptua |
| `ERROR: ...` | Teksti bosh, objekt i papritur ose gabim në enkriptim |

## Testimi (sipas detyrës)

1. Nisni serverin dhe hapni 3 klientë në terminale të ndryshme.
2. Nga secili dërgoni të paktën 2 tekste; kontrolloni që statusi është `OK`.
3. Mbyllni një klient (`/exit` ose Ctrl+C) dhe vazhdoni me të tjerët: komunikimi nuk ndërpritet.
4. Hapni klientin e 4-t ndërsa 3 janë aktivë: merrni njoftimin `BUSY`. Pas daljes së njërit, një klient i ri lidhet.

## Testi automatik

Pasi të kesh kompiluar klasat dhe nisur serverin në portin 8000, mbyll klientët manualë dhe ekzekuto në një terminal të ri nga dosja e projektit.

```bash
java -cp . tests/ServerTest.java
```

Testi hap tre lidhje, kontrollon përgjigjen BUSY për klientin e katërt dhe verifikon që një klient i ri mund të lidhet pasi lirohet një vend.
