import java.io.Serializable;

/**
 * Objekti që serveri ia kthen klientit.
 *
 * status ka këto vlera:
 *   "OK"         - kërkesa u përpunua me sukses
 *   "ERROR: ..." - ndodhi një gabim (teksti bosh, objekt i pavlefshëm, gabim në AES, ...)
 *   "READY"      - përshëndetja e serverit pasi lidhja u pranua
 *   "BUSY"       - serveri ka arritur kufirin e klientëve aktivë (sfida me Semaphore)
 */
public class EncryptionResponse implements Serializable {

    private static final long serialVersionUID = 1L;

    private final String encryptedText;  // rezultati i enkriptimit i koduar në Base64 (ose mesazh, te READY/BUSY)
    private final String status;

    public EncryptionResponse(String encryptedText, String status) {
        this.encryptedText = encryptedText;
        this.status = status;
    }

    public String getEncryptedText() {
        return encryptedText;
    }

    public String getStatus() {
        return status;
    }

    @Override
    public String toString() {
        return "EncryptionResponse(" + encryptedText + ", " + status + ")";
    }
}
