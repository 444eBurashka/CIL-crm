import { Container, Row, Col, Button } from 'react-bootstrap'

function App() {
  const checkBackend = async () => {
    try {
      const response = await fetch('http://localhost:8000/health')
      const data = await response.json()
      alert(`Backend ответил: ${JSON.stringify(data)}`)
    } catch (error) {
      alert('Backend недоступен. Запустите сервер FastAPI.')
    }
  }

  return (
    <Container className="mt-5">
      <Row className="justify-content-md-center">
        <Col md="auto">
          <h1>CRM Школа иностранных языков</h1>
          <p>Frontend работает. Backend на порту 8000.</p>
          <Button variant="primary" onClick={checkBackend}>
            Проверить связь с Backend
          </Button>
        </Col>
      </Row>
    </Container>
  )
}

export default App