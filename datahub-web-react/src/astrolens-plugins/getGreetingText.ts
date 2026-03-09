export const getGreetingText = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
        return 'Good morning, welcome to Astrolens';
    }
    if (currentHour < 17) {
        return 'Good afternoon, welcome to Astrolens!';
    }
    return 'Good evening, welcome to Astrolens!';
};
