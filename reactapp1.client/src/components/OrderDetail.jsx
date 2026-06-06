import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function OrderDetail() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        fetch(`/api/orders/${id}`)
            .then(res => {
                if (res.ok) return res.json();
                throw new Error('Заказ не найден');
            })
            .then(data => setOrder(data))
            .catch(err => console.error(err));
    }, [id]);

    if (!order) return <div>Загрузка...</div>;

    return (
        <div>
            <h2>Заказ №{order.id}</h2>
            <p><strong>Город отправителя:</strong> {order.senderCity}</p>
            <p><strong>Адрес отправителя:</strong> {order.senderAddress}</p>
            <p><strong>Город получателя:</strong> {order.receiverCity}</p>
            <p><strong>Адрес получателя:</strong> {order.receiverAddress}</p>
            <p><strong>Вес груза:</strong> {order.weight} кг</p>
            <p><strong>Дата забора:</strong> {new Date(order.pickupDate).toLocaleDateString()}</p>
            <Link to="/orders">← Назад к списку</Link>
        </div>
    );
}

export default OrderDetail;