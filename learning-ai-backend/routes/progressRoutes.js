import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* ================= GET USER PROGRESS ================= */
router.get("/:userId", (req, res) => {
  const { userId } = req.params;

  db.query(
    "SELECT * FROM progress WHERE user_id = ?",
    [userId],
    (err, results) => {
      if (err) {
        console.error("GET PROGRESS ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }

      // 🔥 FIX: If no progress → create default
      if (results.length === 0) {
        const defaultProgress = {
          user_id: userId,
          level: "Beginner",
          xp: 0,
          next_level_xp: 100,
          streak: 1,
          completed: 0,
          accuracy: 0,
          speed: 0,
          consistency: 0
        };

        db.query(
          `INSERT INTO progress 
          (user_id, level, xp, next_level_xp, streak, completed, accuracy, speed, consistency)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            defaultProgress.user_id,
            defaultProgress.level,
            defaultProgress.xp,
            defaultProgress.next_level_xp,
            defaultProgress.streak,
            defaultProgress.completed,
            defaultProgress.accuracy,
            defaultProgress.speed,
            defaultProgress.consistency
          ],
          (insertErr) => {
            if (insertErr) {
              console.error("INSERT ERROR:", insertErr);
              return res.status(500).json({ message: "Insert failed" });
            }

            // 🔥 send default + skills
            return res.json({
              ...defaultProgress,
              skills: []
            });
          }
        );

        return;
      }

      const data = results[0];

      // 🔥 ADD SKILLS (simple logic)
      const skills = [
        { name: "Accuracy", value: data.accuracy || 0 },
        { name: "Speed", value: data.speed || 0 },
        { name: "Consistency", value: data.consistency || 0 }
      ];

      res.json({
        ...data,
        skills
      });
    }
  );
});

/* ================= UPDATE USER PROGRESS ================= */
router.post("/:userId", (req, res) => {
  const { userId } = req.params;

  const {
    level,
    xp,
    next_level_xp,
    streak,
    completed,
    accuracy,
    speed,
    consistency
  } = req.body;

  db.query(
    `UPDATE progress 
     SET level=?, xp=?, next_level_xp=?, streak=?, 
         completed=?, accuracy=?, speed=?, consistency=? 
     WHERE user_id=?`,
    [
      level,
      xp,
      next_level_xp,
      streak,
      completed,
      accuracy,
      speed,
      consistency,
      userId
    ],
    (err, result) => {
      if (err) {
        console.error("UPDATE PROGRESS ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }

      // 🔥 FIX: if no row updated → insert
      if (result.affectedRows === 0) {
        db.query(
          `INSERT INTO progress 
          (user_id, level, xp, next_level_xp, streak, completed, accuracy, speed, consistency)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            userId,
            level,
            xp,
            next_level_xp,
            streak,
            completed,
            accuracy,
            speed,
            consistency
          ],
          (insertErr) => {
            if (insertErr) {
              console.error("INSERT ERROR:", insertErr);
              return res.status(500).json({ message: "Insert failed" });
            }

            res.json({ message: "Progress created successfully" });
          }
        );
      } else {
        res.json({ message: "Progress updated successfully" });
      }
    }
  );
});

export default router;