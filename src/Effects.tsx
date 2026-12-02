import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    // Инициализируем состоянием -1, так как по условию изначально сообщений нет
    const [message, setMessage] = useState<number>(-1);

    useEffect(() => {
        // При смене источника сбрасываем сообщение на -1
        setMessage(-1);

        // Создаем колбэк
        const handleMessage = (payload: number) => {
            setMessage(payload);
        };

        // Подписываемся
        subscribe(sourceId, handleMessage);

        // Функция очистки
        return () => {
            unsubscribe(sourceId, handleMessage);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}
