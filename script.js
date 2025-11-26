async function generate(){
  const input = document.getElementById('input').value;
  document.getElementById('output').innerText = '생성 중...';
  document.getElementById('output').innerText = 
    '[데모 버전]\n\n입력: ' + input + '\n\n→ 실제 Gemini API 연결 전 테스트 출력입니다.';
}
