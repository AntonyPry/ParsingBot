import { sequelize } from './database';
import { config } from './config';
import { logger } from './logger';

(async () => {
	try {
		// Подключаемся к БД
		await sequelize.authenticate();
		logger.info('Подключено к БД');

		// Импорт приложения запускает polling и планировщик.
		const { app } = await import('./app');
		app.listen(config.PORT || 5000, () => {
			logger.info(`Сервер запущен на порту ${config.PORT}`);
		});
	} catch (error) {
		logger.error('Ошибка запуска приложения:', error);
		process.exitCode = 1;
	}
})();
