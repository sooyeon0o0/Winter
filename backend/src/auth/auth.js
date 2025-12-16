import express from 'express';
import bcrypt from 'bcrypt';
import pool from '../db/connect.js';
import 'dotenv/config';


const router = express.Router();

const JWT_SELECT = process.env.JWT_SELECT;
const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 10 );

router.post('/register', async(req, res) => {
    const{ email,password, name } = req.body;

    if(!email?.trim() || !password || !name?.trim()) {
        return res.status(400).json({ message: '필수 항목을 입력해 주세요.'});
    }
    try {
        const exists = await pool.query(
            `SELECT 1 FROM users WHERE email = $1`,
            [email.trim()]
        );

        if (exists.rowCount > 0) {
            return res.status(400).json({message: '이미 사용 중인 이메일입니다.'});
        }

        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        await pool.query(
            `
            INSERT INTO users (email, password_hash, name)
            VALUES ($1, $2, $3)
            `,
            [email.trim(), passwordHash, name.trim()]
        );

        return res.status(201).json({
            message: '회원가입 성공'
        });
    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({message: '회원가입 중 오류가 발생했습니다.'});
    }
});

export default router;