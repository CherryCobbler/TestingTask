import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function OrderList() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetch('/api/orders')
            .then(res => res.json())
            .then(data => setOrders(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h2>Список заказов</h2>
            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>Номер заказа</th>
                        <th>Город отправителя</th>
                        <th>Адрес отправителя</th>
                        <th>Город получателя</th>
                        <th>Адрес получателя</th>
                        <th>Вес (кг)</th>
                        <th>Дата забора</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td><Link to={`/orders/${order.id}`}>{order.id}</Link></td>
                            <td>{order.senderCity}</td>
                            <td>{order.senderAddress}</td>
                            <td>{order.receiverCity}</td>
                            <td>{order.receiverAddress}</td>
                            <td>{order.weight}</td>
                            <td>{new Date(order.pickupDate).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default OrderList;