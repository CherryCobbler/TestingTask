import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import CreateOrder from './components/CreateOrder';
import OrderList from './components/OrderList';
import OrderDetail from './components/OrderDetail';

function App() {
    return (
        <Router>
            <div>
                <nav>
                    <Link to="/create">Создать заказ</Link> |{' '}
                    <Link to="/orders">Список заказов</Link>
                </nav>
                <hr />
                <Routes>
                    <Route path="/create" element={<CreateOrder />} />
                    <Route path="/orders" element={<OrderList />} />
                    <Route path="/orders/:id" element={<OrderDetail />} />
                    <Route path="/" element={<OrderList />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;