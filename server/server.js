const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const port = 3003; // 웹서버 포트는 3003으로 설정

// CORS 설정 (한 번만 설정)
app.use(cors({
  origin: 'http://localhost:3000', // React 앱의 주소
  methods: 'GET,POST',
  allowedHeaders: 'Content-Type',
}));
app.use(express.json()); // express.json()으로 변경

// MySQL 연결 설정
const pool = mysql.createPool({
  host: 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: 'mamory',
  port: 3306, // MySQL 포트
});

// MySQL 연결
pool.getConnection((err, connection) => {
  if (err) {
    console.error('MySQL connection error:', err);
    throw err;
  }
  console.log('MySQL connected!');
  connection.release(); // 커넥션 사용 후 릴리즈 (필요 없음, 자동 처리됨)
});

// 아이디 중복 확인 API
app.post('/api/check-username', (req, res) => {
  const { userId } = req.body;  // 요청에서 userId를 받음

  pool.query('SELECT COUNT(*) AS count FROM users WHERE user_id = ?', [userId], (err, result) => {
    if (err) {
      console.error('MySQL error:', err);
      res.status(500).json({ message: '서버 오류' });
      return;
    }
    const count = result[0].count;
    res.json({ exists: count > 0 });
  });
});

// 비밀번호는 솔트를 붙여 해시로 저장
const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
};

// 회원가입 API
app.post('/api/signup', (req, res) => {
  const { username, userId, password, email, phone_number } = req.body;

  if (!username || !userId || !password || !email) {
    return res.status(400).json({ message: '모든 필드를 입력해주세요.' });
  }

  const query = 'INSERT INTO users (username, user_id, password, email, phone_number) VALUES (?, ?, ?, ?, ?)';
  
  pool.query(query, [username, userId, hashPassword(password), email, phone_number], (err, result) => {
    if (err) {
      console.error('MySQL error:', err);
      res.status(500).json({ message: '회원가입 실패' });
      return;
    }
    res.json({ success: true });
  });
});

// 서버 종료 시 MySQL 연결 종료
process.on('SIGINT', () => {
  pool.end((err) => {
    if (err) {
      console.error('MySQL 연결 종료 오류:', err);
    } else {
      console.log('MySQL 연결 종료');
    }
    process.exit();
  });
});

// 서버 실행
app.listen(port, () => {
  console.log(`서버가 ${port}번 포트에서 실행되고 있습니다.`);
});
