import React, { useState } from 'react';
import Modal from 'react-modal';
import './App.css';
import axios from 'axios';

const modalStyles = {
  content: {
    top: '52%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    transform: 'translate(-50%, -50%)',
    width: '400px',
    height: '600px',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
  },
};

const inputGroupStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '-10px',
};

const buttonStyle = {
  marginLeft: '5px',
  marginBottom: '10px',
  padding: '10px 15px',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  width: '30%',
  height: '40px',
};

const inputStyles = {
  width: '65%',
  padding: '10px',
  borderRadius: '5px',
  border: '1px solid #ccc',
  marginRight: '5px',
  height: '40px',
};

const closeButtonStyle = {
  position: 'absolute',
  top: '10px',
  right: '10px',
  background: 'transparent',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
};

Modal.setAppElement('#root');

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');  // 전화번호 상태 추가
  const [isUserIdUnique, setIsUserIdUnique] = useState(false); // 아이디 중복확인 상태

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // 아이디 중복확인 버튼 클릭
  const handleUserIdCheck = async () => {
    try {
      // 서버에서 중복 아이디를 체크하는 API 호출
      const response = await axios.post('http://localhost:3003/api/check-username', { userId });
      if (response.data.exists) {
        alert('중복된 아이디입니다.');
        setIsUserIdUnique(false);
      } else {
        alert('아이디가 사용 가능합니다.');
        setIsUserIdUnique(true);
      }
    } catch (error) {
      console.error('아이디 중복 확인 실패:', error);
      alert('아이디 중복 확인에 실패했습니다.');
    }
  };

  // 회원가입 처리
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    if (!isUserIdUnique) {
      alert('아이디 중복확인을 해주세요.');
      return;
    }

    try {
      // 회원가입 API 호출
      const response = await axios.post('http://localhost:3003/api/signup', {
        username,
        userId,
        password,
        email,
        phone_number: phoneNumber, // 전화번호도 함께 전송
      });

      if (response.data.success) {
        alert('회원가입이 완료되었습니다.');
        closeModal();
      } else {
        alert('회원가입에 실패했습니다. 다시 시도해주세요.');
      }
    } catch (error) {
      console.error('회원가입 실패:', error);
      alert('회원가입 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className="App">
      {/* 메인헤더 */}
      <div className='MainHeader'>
        <p>MaMoRy</p>
        <div className='HeaderButtons'>
          <button className='Button'>Login</button>
          <button className='Button' onClick={openModal}>Sign Up</button>
        </div>
      </div>

      {/* 회원가입 모달 */}
      <Modal isOpen={isModalOpen} onRequestClose={closeModal} contentLabel="회원가입" style={modalStyles}>
        <button onClick={closeModal} style={closeButtonStyle}>×</button>
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>회원가입</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>이름</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="이름을 입력하세요" 
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>아이디</label>
            <div style={inputGroupStyle}>
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="아이디를 입력하세요"
                style={inputStyles}
              />
              <button 
                type="button" 
                style={buttonStyle} 
                onClick={handleUserIdCheck}
              >
                중복확인
              </button>
            </div>
          </div>
          <div>
            <label>비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
            />
          </div>
          <div>
            <label>비밀번호 확인</label>
            <input
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              placeholder="비밀번호를 확인하세요"
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>이메일</label>
            <div style={inputGroupStyle}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일을 입력하세요"
                style={inputStyles}
              />
              <button type="button" style={buttonStyle}>인증번호 받기</button>
            </div>
          </div>
          {/* 전화번호 입력란 추가 */}
          <div style={{ marginBottom: '15px' }}>
            <label>전화번호</label>
            <input
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="전화번호를 입력하세요"
              style={inputStyles}
            />
          </div>
          <button type="submit">회원가입</button>
        </form>
      </Modal>

      {/* 나머지 페이지 내용 */}
      <div className="BackgroundContainer" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/mainBackground.jpg)` }}>
        <div className="SearchContainer">
          <div className="SearchBox">
            <i className="fas fa-search">🔎</i>
            <input type="text" placeholder="Search..." />
          </div>
        </div>

        <div className="SectionContainer">
          <div className="SectionContent">추천 많은 리뷰</div>
          <div className="SectionContent">최신 리뷰</div>
          <div className="SectionContent">조회수 많은 리뷰</div>
        </div>
      </div>

      {/* 채팅 버튼 */}
      <div className="ChatButton">
        <i className="ChatButtonIcon">💬</i>
      </div>

      {/* 메인푸터 */}
      <div className="Footer">
        <div className="FooterText">
          &copy; 2024 MaMoRy. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default App;
