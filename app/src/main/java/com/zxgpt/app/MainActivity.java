
package com.zxgpt.app;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.widget.*;

public class MainActivity extends Activity {

    LinearLayout chat;
    EditText input;
    ScrollView scroll;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.rgb(10, 15, 30));

        TextView title = new TextView(this);
        title.setText("ZXGPT V1");
        title.setTextColor(Color.WHITE);
        title.setTextSize(24);
        title.setPadding(20, 25, 20, 25);
        root.addView(title);

        scroll = new ScrollView(this);
        chat = new LinearLayout(this);
        chat.setOrientation(LinearLayout.VERTICAL);
        chat.setPadding(15, 15, 15, 15);
        scroll.addView(chat);

        addMessage("Halo! Aku ZXGPT. Ada yang bisa kubantu?");

        root.addView(scroll, new LinearLayout.LayoutParams(
            -1, 0, 1
        ));

        LinearLayout bottom = new LinearLayout(this);
        bottom.setPadding(10, 10, 10, 10);

        input = new EditText(this);
        input.setHint("Tulis pesan...");
        input.setTextColor(Color.WHITE);
        input.setHintTextColor(Color.GRAY);

        bottom.addView(input, new LinearLayout.LayoutParams(
            0, -2, 1
        ));

        Button send = new Button(this);
        send.setText("Kirim");
        bottom.addView(send);

        send.setOnClickListener(v -> {
            String msg = input.getText().toString().trim();

            if (msg.isEmpty()) return;

            addMessage("Kamu: " + msg);
            addMessage("ZXGPT: Otak AI sedang dikembangkan.");

            input.setText("");
        });

        root.addView(bottom);
        setContentView(root);
    }

    void addMessage(String text) {
        TextView bubble = new TextView(this);
        bubble.setText(text);
        bubble.setTextColor(Color.WHITE);
        bubble.setTextSize(16);
        bubble.setPadding(15, 15, 15, 15);

        chat.addView(bubble);
        scroll.post(() -> scroll.fullScroll(ScrollView.FOCUS_DOWN));
    }
}
