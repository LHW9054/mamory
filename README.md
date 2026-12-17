<img src="docs/banner.png" width="100%" alt="MaMoRy">

# MaMoRy

<img src="https://img.shields.io/badge/React-149ECA?style=flat-square&logo=react&logoColor=white" alt="React"> <img src="https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js"> <img src="https://img.shields.io/badge/Express-404040?style=flat-square&logo=express&logoColor=white" alt="Express"> <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white" alt="MySQL">

[日本語](#日本語) | [한국어](#한국어)

## 日本語

映画・本・ドラマ・音楽の感想を残すレビューサイトとして企画しました。React と Node.js の学習を兼ねた個人制作で、現在は会員登録まで実装しています。

| | |
|---|---|
| **練習した技術** | React の state とモーダル、Express の API、MySQL 連携 |
| **期間** | 2024.11 〜 2025.01 |
| **人数** | 1名 |
| **技術** | React 18, Node.js, Express, MySQL |
| **状態** | メイン画面のレイアウトと会員登録まで。レビュー・検索・チャットは未実装 |

### 🙋 担当したこと

- メイン画面のレイアウト
- 会員登録モーダル（ID重複確認、パスワード確認）
- 会員登録 API と DB 設計

### 💡 ポイント

- 画面（React）と API（Express）を分けて作りました
- パスワードはソルト付きハッシュで保存します

### 🖼️ 画面

| メイン | 会員登録 |
|---|---|
| ![メイン](docs/main.png) | ![会員登録](docs/signup.png) |


### 🚀 動かし方

```bash
npm install
mysql -u root -p < server/schema.sql
DB_PASSWORD=<password> node server/server.js
npm start
```


---

## 한국어

영화·책·드라마·음악 감상을 남기는 리뷰 사이트로 기획했습니다. React와 Node.js를 공부하며 만든 개인 작업으로, 현재 회원가입까지 구현했습니다.

| | |
|---|---|
| **연습한 기술** | React state와 모달, Express API, MySQL 연동 |
| **기간** | 2024.11 ~ 2025.01 |
| **인원** | 1명 |
| **기술** | React 18, Node.js, Express, MySQL |
| **상태** | 메인 화면 레이아웃과 회원가입까지. 리뷰·검색·채팅은 미구현 |

### 🙋 담당한 부분

- 메인 화면 레이아웃
- 회원가입 모달 (아이디 중복 확인, 비밀번호 확인)
- 회원가입 API와 DB 설계

### 💡 포인트

- 화면(React)과 API(Express)를 나눠 만들었습니다
- 비밀번호는 솔트를 붙인 해시로 저장합니다

### 🖼️ 화면

| 메인 | 회원가입 |
|---|---|
| ![메인](docs/main.png) | ![회원가입](docs/signup.png) |


### 🚀 실행 방법

```bash
npm install
mysql -u root -p < server/schema.sql
DB_PASSWORD=<password> node server/server.js
npm start
```

