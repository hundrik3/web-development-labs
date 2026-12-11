let dishes = [];

async function loadDishes() {
    const response = await fetch('https://edu.std-900.ist.mospolytech.ru/labs/api/dishes');
    if (!response.ok) {
        throw new Error('Сервер временно недоступен.');
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('Не удалось прочитать меню.');
    }
    return data.map(dish => {
        let category = dish.category;
        if (category === 'main-course' || category === 'main_course') {
            category = 'main_dish';
        }
        if (category === 'salads') {
            category = 'salad';
        }
        const image = typeof dish.image === 'string' ? dish.image.replace(/^http:\/\//, 'https://') : '';
        return { ...dish, category, image };
    });
}
