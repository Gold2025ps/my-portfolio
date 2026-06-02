<?php
// view_messages.php
try {
    $db = new PDO('sqlite:portfolio.sqlite');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Fetch all messages
    $result = $db->query("SELECT * FROM messages ORDER BY created_at DESC");
    $messages = $result->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die("Database error: " . $e->getMessage());
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Messages</title>
    <style>
        body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; padding: 2rem; }
        table { width: 100%; border-collapse: collapse; margin-top: 1rem; background: #1e293b; border-radius: 8px; overflow: hidden; }
        th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #334155; }
        th { background: #38bdf8; color: #0f172a; font-weight: 600; }
        tr:last-child td { border-bottom: none; }
        tr:hover { background: #334155; }
        h1 { color: #38bdf8; }
        .empty { text-align: center; padding: 2rem; color: #94a3b8; }
    </style>
</head>
<body>
    <h1>📬 Contact Form Messages</h1>
    
    <?php if (count($messages) > 0): ?>
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date Sent</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($messages as $msg): ?>
            <tr>
                <td><?php echo htmlspecialchars($msg['id']); ?></td>
                <td><?php echo htmlspecialchars($msg['name']); ?></td>
                <td><?php echo htmlspecialchars($msg['email']); ?></td>
                <td><?php echo htmlspecialchars($msg['subject']); ?></td>
                <td><?php echo htmlspecialchars($msg['message']); ?></td>
                <td><?php echo htmlspecialchars($msg['created_at']); ?></td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
    <?php else: ?>
        <div class="empty">No messages found yet.</div>
    <?php endif; ?>
</body>
</html>
