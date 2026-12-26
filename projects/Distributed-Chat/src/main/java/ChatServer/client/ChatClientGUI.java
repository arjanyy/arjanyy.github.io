package ChatServer.client;

import ChatServer.common.Message;
import ChatServer.common.MessageType;
import javafx.application.Application;
import javafx.application.Platform;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.geometry.Insets;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.input.KeyCode;
import javafx.scene.layout.*;
import javafx.scene.paint.Color;
import javafx.scene.text.Font;
import javafx.scene.text.FontWeight;
import javafx.scene.text.Text;
import javafx.scene.text.TextFlow;
import javafx.stage.Modality;
import javafx.stage.Stage;

//GUI kryesore e klientit
//Menaxhon login, chat, dhoma dhe userat
public class ChatClientGUI extends Application {

    //Njgyrat kryesore te UI per stilim
    private static final String BG_DARK      = "#1e1e2e";
    private static final String BG_PANEL     = "#2a2a3e";
    private static final String BG_BUBBLE_ME = "#4a4a8a";
    private static final String BG_BUBBLE    = "#2e2e4e";
    private static final String COLOR_RED    = "#e06c75";
    private static final String COLOR_GREEN  = "#98c379";
    private static final String COLOR_YELLOW = "#e5c07b";
    private static final String COLOR_BLUE   = "#61afef";
    private static final String COLOR_GREY   = "#5c6370";
    private static final String COLOR_WHITE  = "#abb2bf";

    //Komponentet kryesore te GUI
    private Stage stage;
    private VBox messageBox;
    private ScrollPane scrollPane;
    private TextField inputField;
    private Label statusLabel;
    private Label roomLabel;
    private ListView<String> roomList;
    private ListView<String> userList;
    private ObservableList<String> roomItems = FXCollections.observableArrayList();
    private ObservableList<String> userItems = FXCollections.observableArrayList();

    //Client network layer(komunikimi me serverin)
    private ChatClient client;
    private String myUsername;
    private boolean loggedIn = false;

    public static void main(String[] args) {
        launch(args);
    }

    @Override
    public void start(Stage primaryStage) {
        this.stage = primaryStage;
        stage.setTitle("Chat System");

        BorderPane root = new BorderPane();
        root.setStyle("-fx-background-color: " + BG_DARK + ";");

        //Ndertimi i layoutit kryesor
        root.setTop(buildTopBar());
        root.setLeft(buildRoomPanel());
        root.setCenter(buildChatArea());
        root.setRight(buildUserPanel());
        root.setBottom(buildInputArea());

        Scene scene = new Scene(root, 1000, 650);
        stage.setScene(scene);

        //Kur mbyllet dritarja, mbyllet edhe lidhja me serverin
        stage.setOnCloseRequest(e -> {
            if (client != null) client.disconnect();
            Platform.exit();
        });
        stage.show();

        //Hap login popup menjehere
        Platform.runLater(this::showLoginPopup);
    }

    // NDERTIMI I UI

    //Top bar qe shfaq statusin dhe dhomen aktuale
    private HBox buildTopBar() {
        HBox bar = new HBox(15);
        bar.setPadding(new Insets(12, 20, 12, 20));
        bar.setAlignment(Pos.CENTER_LEFT);
        bar.setStyle("-fx-background-color: " + BG_PANEL + ";"
                + "-fx-border-color: #3a3a5e; -fx-border-width: 0 0 1 0;");

        Label title = new Label("Chat System");
        title.setFont(Font.font("Monospace", FontWeight.BOLD, 18));
        title.setTextFill(Color.web(COLOR_RED));

        Label sep = new Label("|");
        sep.setTextFill(Color.web(COLOR_GREY));
        sep.setFont(Font.font(16));

        statusLabel = new Label("Not connected");
        statusLabel.setFont(Font.font("Monospace", 13));
        statusLabel.setTextFill(Color.web(COLOR_GREY));

        Label sep2 = new Label("|");
        sep2.setTextFill(Color.web(COLOR_GREY));
        sep2.setFont(Font.font(16));

        roomLabel = new Label("No room");
        roomLabel.setFont(Font.font("Monospace", 13));
        roomLabel.setTextFill(Color.web(COLOR_YELLOW));

        bar.getChildren().addAll(title, sep, statusLabel, sep2, roomLabel);
        return bar;
    }

    //Paneli i dhomave
    private VBox buildRoomPanel() {
        VBox panel = new VBox(6);
        panel.setPrefWidth(180);
        panel.setPadding(new Insets(0));
        panel.setStyle("-fx-background-color: " + BG_PANEL + ";"
                + "-fx-border-color: #3a3a5e; -fx-border-width: 0 1 0 0;");

        Label header = new Label("  ROOMS");
        header.setMaxWidth(Double.MAX_VALUE);
        header.setPadding(new Insets(10, 8, 10, 8));
        header.setFont(Font.font("Monospace", FontWeight.BOLD, 11));
        header.setTextFill(Color.web(COLOR_GREY));
        header.setStyle("-fx-background-color: #252535;");

        roomList = new ListView<>(roomItems);
        roomList.setStyle("-fx-background-color: transparent; -fx-border-color: transparent;");
        VBox.setVgrow(roomList, Priority.ALWAYS);

        //Stilimi i seciles qelize te dhomave
        roomList.setCellFactory(lv -> new ListCell<>() {
            @Override
            protected void updateItem(String item, boolean empty) {
                super.updateItem(item, empty);
                if (empty || item == null) {
                    setText(null);
                    setStyle("-fx-background-color: transparent;");
                    return;
                }
                // Formati: "roomName:count"
                String name  = item.split(":")[0];
                String count = item.contains(":") ? item.split(":")[1] : "0";
                setText("# " + name + " (" + count + ")");
                setFont(Font.font("Monospace", 12));

                boolean active = client != null
                        && name.equalsIgnoreCase(client.getCurrentRoom());
                if (active) {
                    setStyle("-fx-background-color: #3a3a6e;"
                            + "-fx-text-fill: " + COLOR_GREEN + ";");
                } else {
                    setStyle("-fx-background-color: transparent;"
                            + "-fx-text-fill: " + COLOR_WHITE + ";");
                }
            }
        });

        //Double click per me u bashku ne nje dhome
        roomList.setOnMouseClicked(e -> {
            if (e.getClickCount() == 2) {
                String sel = roomList.getSelectionModel().getSelectedItem();
                if (sel != null && client != null) {
                    client.sendJoinRoom(sel.split(":")[0]);
                }
            }
        });

        //Butonat
        Button btnCreate = makeButton("+ Create Room", COLOR_GREEN);
        Button btnLeave  = makeButton("Leave Room", COLOR_RED);

        btnCreate.setMaxWidth(Double.MAX_VALUE);
        btnLeave.setMaxWidth(Double.MAX_VALUE);

        btnCreate.setOnAction(e -> showCreateRoomPopup());
        btnLeave.setOnAction(e -> {
            if (client != null) client.sendLeaveRoom();
        });

        VBox buttons = new VBox(4, btnCreate, btnLeave);
        buttons.setPadding(new Insets(8));

        panel.getChildren().addAll(header, roomList, buttons);
        return panel;
    }

    //Zona e chat-it ku shfaqen mesazhet
    private VBox buildChatArea() {
        VBox area = new VBox();
        area.setStyle("-fx-background-color: " + BG_DARK + ";");

        messageBox = new VBox(8);
        messageBox.setPadding(new Insets(12));

        scrollPane = new ScrollPane(messageBox);
        scrollPane.setFitToWidth(true);
        scrollPane.setStyle("-fx-background: " + BG_DARK + ";"
                + "-fx-background-color: " + BG_DARK + ";"
                + "-fx-border-color: transparent;");
        scrollPane.setHbarPolicy(ScrollPane.ScrollBarPolicy.NEVER);
        VBox.setVgrow(scrollPane, Priority.ALWAYS);

        // Auto scroll kur mesazhet arrijne
        messageBox.heightProperty().addListener((o, oldH, newH) ->
                scrollPane.setVvalue(1.0));

        area.getChildren().add(scrollPane);
        return area;
    }

    //Paneli i userave online
    private VBox buildUserPanel() {
        VBox panel = new VBox(6);
        panel.setPrefWidth(160);
        panel.setStyle("-fx-background-color: " + BG_PANEL + ";"
                + "-fx-border-color: #3a3a5e; -fx-border-width: 0 0 0 1;");

        Label header = new Label("  USERS");
        header.setMaxWidth(Double.MAX_VALUE);
        header.setPadding(new Insets(10, 8, 10, 8));
        header.setFont(Font.font("Monospace", FontWeight.BOLD, 11));
        header.setTextFill(Color.web(COLOR_GREY));
        header.setStyle("-fx-background-color: #252535;");

        userList = new ListView<>(userItems);
        userList.setStyle("-fx-background-color: transparent; -fx-border-color: transparent;");
        VBox.setVgrow(userList, Priority.ALWAYS);

        userList.setCellFactory(lv -> new ListCell<>() {
            @Override
            protected void updateItem(String item, boolean empty) {
                super.updateItem(item, empty);
                if (empty || item == null) {
                    setText(null);
                    setStyle("-fx-background-color: transparent;");
                    return;
                }
                boolean me = myUsername != null && item.equalsIgnoreCase(myUsername);
                setText((me ? "* " : "  ") + item);
                setFont(Font.font("Monospace", 12));
                setStyle("-fx-background-color: transparent; -fx-text-fill: "
                        + (me ? COLOR_GREEN : COLOR_WHITE) + ";");
            }
        });

        Button btnRefresh = makeButton("Refresh Users", COLOR_GREY);
        btnRefresh.setMaxWidth(Double.MAX_VALUE);
        btnRefresh.setOnAction(e -> { if (client != null) client.requestUserList(); });

        VBox btns = new VBox(4, btnRefresh);
        btns.setPadding(new Insets(8));

        panel.getChildren().addAll(header, userList, btns);
        return panel;
    }

    //Zona e inputit per dergimin e mesazheve
    private HBox buildInputArea() {
        HBox bar = new HBox(8);
        bar.setPadding(new Insets(10, 14, 10, 14));
        bar.setAlignment(Pos.CENTER);
        bar.setStyle("-fx-background-color: " + BG_PANEL + ";"
                + "-fx-border-color: #3a3a5e; -fx-border-width: 1 0 0 0;");

        inputField = new TextField();
        inputField.setPromptText("Type a message and press Enter...");
        inputField.setStyle(
                "-fx-background-color: " + BG_DARK + ";"
                        + "-fx-text-fill: " + COLOR_WHITE + ";"
                        + "-fx-prompt-text-fill: " + COLOR_GREY + ";"
                        + "-fx-border-color: #3a3a5e;"
                        + "-fx-border-radius: 5;"
                        + "-fx-background-radius: 5;"
                        + "-fx-font-family: Monospace;"
                        + "-fx-font-size: 13px;"
                        + "-fx-padding: 8 10;");
        HBox.setHgrow(inputField, Priority.ALWAYS);
        inputField.setOnKeyPressed(e -> {
            if (e.getCode() == KeyCode.ENTER) sendMessage();
        });

        Button btnSend    = makeButton("Send", COLOR_GREEN);

        btnSend.setOnAction(e -> sendMessage());
        bar.getChildren().addAll(inputField, btnSend);
        return bar;
    }

    // MENAXHIMI I MESAZHEVE

    //Merr mesazhet nga serveri dhe i shfaqe ne UI
    private void handleMessage(Message msg) {
        Platform.runLater(() -> {
            switch (msg.getType()) {
                case LOGIN_SUCCESS:
                    loggedIn = true;
                    statusLabel.setText(myUsername + " | ONLINE");
                    statusLabel.setTextFill(Color.web(COLOR_GREEN));
                    addSystemMessage(msg.getContent(), COLOR_BLUE);
                    client.requestRoomList();
                    break;

                case LOGIN_FAILED:
                    addSystemMessage("Login failed: " + msg.getContent(), COLOR_RED);
                    Platform.runLater(this::showLoginPopup);
                    break;

                case BROADCAST:
                    boolean mine = msg.getSender().equals(myUsername);
                    addChatBubble(msg, mine);
                    break;

                case USER_JOINED:
                case USER_LEFT:
                    addSystemMessage(msg.getContent(),
                            msg.getType() == MessageType.USER_JOINED
                                    ? COLOR_GREEN : COLOR_YELLOW);
                    client.requestUserList();
                    break;

                case ROOM_CREATED:
                case ROOM_JOINED:
                    roomLabel.setText("# " + msg.getRoom());
                    roomLabel.setTextFill(Color.web(COLOR_GREEN));
                    addSystemMessage(msg.getContent(), COLOR_GREEN);
                    client.requestRoomList();
                    client.requestUserList();
                    roomList.refresh();
                    break;

                case ROOM_LEFT:
                    roomLabel.setText("No room");
                    roomLabel.setTextFill(Color.web(COLOR_YELLOW));
                    addSystemMessage("You left the room.", COLOR_YELLOW);
                    client.requestRoomList();
                    break;

                case ROOM_ERROR:
                case ERROR:
                    addSystemMessage("Error: " + msg.getContent(), COLOR_RED);
                    break;

                case ROOM_LIST:
                    updateRoomList(msg.getContent());
                    break;

                case USER_LIST:
                    updateUserList(msg.getContent());
                    break;

                case SERVER_INFO:
                    addSystemMessage(msg.getContent(), COLOR_BLUE);
                    break;

                default:
                    break;
            }
        });
    }

    // SHFAQJA E MESAZHEVE

    //Shfaq mesazhin ne bubble chat
    private void addChatBubble(Message msg, boolean isMine) {
        HBox row = new HBox();
        row.setMaxWidth(Double.MAX_VALUE);
        row.setPadding(new Insets(2, 8, 2, 8));
        row.setAlignment(isMine ? Pos.CENTER_RIGHT : Pos.CENTER_LEFT);

        VBox bubble = new VBox(3);
        bubble.setMaxWidth(480);
        bubble.setPadding(new Insets(7, 12, 7, 12));
        bubble.setStyle("-fx-background-color: " + (isMine ? BG_BUBBLE_ME : BG_BUBBLE) + ";"
                + "-fx-background-radius: 10;");

        // Sender + time
        Label meta = new Label(msg.getSender() + "  " + msg.getTimestamp());
        meta.setFont(Font.font("Monospace", FontWeight.BOLD, 11));
        meta.setTextFill(Color.web(isMine ? COLOR_BLUE : COLOR_YELLOW));

        // Permbajtja e mesazhit
        Text text = new Text(msg.getContent());
        text.setFill(Color.web(COLOR_WHITE));
        text.setFont(Font.font("Monospace", 13));
        text.setWrappingWidth(440);

        TextFlow tf = new TextFlow(text);

        bubble.getChildren().addAll(meta, tf);
        row.getChildren().add(bubble);
        messageBox.getChildren().add(row);
    }

    private void addSystemMessage(String text, String color) {
        HBox row = new HBox();
        row.setAlignment(Pos.CENTER);
        row.setPadding(new Insets(3));

        Label lbl = new Label("--- " + text + " ---");
        lbl.setFont(Font.font("Monospace", 11));
        lbl.setTextFill(Color.web(color));

        row.getChildren().add(lbl);
        messageBox.getChildren().add(row);
    }

    // Perditesimet e listave

    private void updateRoomList(String data) {
        roomItems.clear();
        if (data == null || data.isEmpty()) return;
        for (String part : data.split(",")) {
            if (!part.trim().isEmpty()) {
                roomItems.add(part.trim());
            }
        }
        roomList.refresh();
    }

    private void updateUserList(String data) {
        userItems.clear();
        if (data == null || data.isEmpty()) return;
        for (String part : data.split(",")) {
            if (!part.trim().isEmpty()) {
                userItems.add(part.trim());
            }
        }
    }

    //Popup per login ne server
    private void showLoginPopup() {
        Stage popup = new Stage();
        popup.initModality(Modality.APPLICATION_MODAL);
        popup.initOwner(stage);
        popup.setTitle("Connect to Chat Server");
        popup.setResizable(false);

        VBox root = new VBox(14);
        root.setPadding(new Insets(24, 28, 24, 28));
        root.setStyle("-fx-background-color: " + BG_PANEL + ";");
        root.setAlignment(Pos.CENTER_LEFT);
        root.setPrefWidth(360);

        Label title = new Label("Connect to Chat");
        title.setFont(Font.font("Monospace", FontWeight.BOLD, 18));
        title.setTextFill(Color.web(COLOR_RED));

        TextField hostField = makeTextField("Server Host", "localhost");
        TextField portField = makeTextField("Port", "12345");
        TextField userField = makeTextField("Your Username", "");

        Label errorLabel = new Label("");
        errorLabel.setTextFill(Color.web(COLOR_RED));
        errorLabel.setFont(Font.font("Monospace", 11));
        errorLabel.setWrapText(true);

        Button connectBtn = makeButton("Connect", COLOR_GREEN);
        connectBtn.setMaxWidth(Double.MAX_VALUE);
        connectBtn.setFont(Font.font("Monospace", FontWeight.BOLD, 13));

        Runnable doConnect = () -> {
            String host = hostField.getText().trim();
            String portStr = portField.getText().trim();
            String username = userField.getText().trim();

            //Validim i thjeshte
            if (host.isEmpty()) { errorLabel.setText("Host is required."); return; }
            if (username.isEmpty()) { errorLabel.setText("Username is required."); return; }
            if (!username.matches("[a-zA-Z0-9_]+")) {
                errorLabel.setText("Username: only letters, numbers, _");
                return;
            }

            int port;
            try {
                port = Integer.parseInt(portStr);
            } catch (NumberFormatException ex) {
                errorLabel.setText("Port must be a number.");
                return;
            }

            myUsername = username;
            client = new ChatClient(
                    this::handleMessage,
                    () -> Platform.runLater(() -> {
                        statusLabel.setText("DISCONNECTED");
                        statusLabel.setTextFill(Color.web(COLOR_RED));
                        addSystemMessage("Lost connection to server.", COLOR_RED);
                    })
            );

            if (client.connect(host, port)) {
                client.sendLogin(username);
                popup.close();
            } else {
                errorLabel.setText("Could not connect to " + host + ":" + port);
            }
        };

        connectBtn.setOnAction(e -> doConnect.run());
        userField.setOnKeyPressed(e -> { if (e.getCode() == KeyCode.ENTER) doConnect.run(); });

        root.getChildren().addAll(
                title,
                makeFieldGroup("Host", hostField),
                makeFieldGroup("Port", portField),
                makeFieldGroup("Username", userField),
                errorLabel,
                connectBtn
        );

        popup.setScene(new Scene(root));
        popup.showAndWait();
    }

    private void showCreateRoomPopup() {
        if (!loggedIn) { addSystemMessage("Connect first!", COLOR_RED); return; }

        Stage popup = new Stage();
        popup.initModality(Modality.APPLICATION_MODAL);
        popup.initOwner(stage);
        popup.setTitle("Create Room");
        popup.setResizable(false);

        VBox root = new VBox(14);
        root.setPadding(new Insets(24, 28, 24, 28));
        root.setStyle("-fx-background-color: " + BG_PANEL + ";");

        Label title = new Label("Create a Room");
        title.setFont(Font.font("Monospace", FontWeight.BOLD, 15));
        title.setTextFill(Color.web(COLOR_GREEN));

        TextField nameField = makeTextField("Room name (e.g. java-help)", "");

        Label err = new Label("");
        err.setTextFill(Color.web(COLOR_RED));

        Button btn = makeButton("Create", COLOR_GREEN);
        btn.setMaxWidth(Double.MAX_VALUE);
        btn.setOnAction(e -> {
            String n = nameField.getText().trim();
            if (n.isEmpty()) { err.setText("Name cannot be empty."); return; }
            if (!n.matches("[a-zA-Z0-9_-]+")) {
                err.setText("Only letters, numbers, - and _");
                return;
            }
            client.sendCreateRoom(n);
            popup.close();
        });

        root.getChildren().addAll(title, makeFieldGroup("Room Name", nameField), err, btn);
        popup.setScene(new Scene(root, 320, 200));
        popup.showAndWait();
    }

    //Dergon mesazhin ne server
    private void sendMessage() {
        if (!loggedIn) { addSystemMessage("You are not connected!", COLOR_RED); return; }
        String text = inputField.getText().trim();
        if (text.isEmpty()) return;
        client.sendChatMessage(text);
        inputField.clear();
    }


    private Button makeButton(String text, String color) {
        Button btn = new Button(text);
        btn.setFont(Font.font("Monospace", 12));
        btn.setStyle(
                "-fx-background-color: transparent;"
                        + "-fx-text-fill: " + color + ";"
                        + "-fx-border-color: " + color + ";"
                        + "-fx-border-radius: 5;"
                        + "-fx-background-radius: 5;"
                        + "-fx-padding: 5 12;"
                        + "-fx-cursor: hand;");
        btn.setOnMouseEntered(e ->
                btn.setStyle(btn.getStyle() + "-fx-background-color: rgba(255,255,255,0.05);"));
        btn.setOnMouseExited(e ->
                btn.setStyle(btn.getStyle().replace(
                        "-fx-background-color: rgba(255,255,255,0.05);",
                        "-fx-background-color: transparent;")));
        return btn;
    }

    private TextField makeTextField(String prompt, String def) {
        TextField f = new TextField(def);
        f.setPromptText(prompt);
        f.setFont(Font.font("Monospace", 13));
        f.setStyle(
                "-fx-background-color: " + BG_DARK + ";"
                        + "-fx-text-fill: " + COLOR_WHITE + ";"
                        + "-fx-prompt-text-fill: " + COLOR_GREY + ";"
                        + "-fx-border-color: #3a3a5e;"
                        + "-fx-border-radius: 5;"
                        + "-fx-background-radius: 5;"
                        + "-fx-padding: 6 10;");
        return f;
    }

    private VBox makeFieldGroup(String labelText, TextField field) {
        Label lbl = new Label(labelText);
        lbl.setFont(Font.font("Monospace", 11));
        lbl.setTextFill(Color.web(COLOR_GREY));
        field.setMaxWidth(Double.MAX_VALUE);
        return new VBox(4, lbl, field);
    }
}