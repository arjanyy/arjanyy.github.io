import java.io.Serializable;

/**
 * Objekti që klienti ia dërgon serverit.
 * Implementon Serializable, prandaj mund të transmetohet me ObjectOutputStream.
 */
public class EncryptionRequest implements Serializable {

    // Versioni i klasës. Klienti dhe serveri duhet të kenë të njëjtën klasë (të njëjtin serialVersionUID).
    private static final long serialVersionUID = 1L;

    private final String clientId;  // identifikuesi i klientit, p.sh. "K1"
    private final String text;      // teksti që duhet enkriptuar

    public EncryptionRequest(String clientId, String text) {
        this.clientId = clientId;
        this.text = text;
    }

    public String getClientId() {
        return clientId;
    }

    public String getText() {
        return text;
    }

    @Override
    public String toString() {
        return "EncryptionRequest(" + clientId + ", \"" + text + "\")";
    }
}
