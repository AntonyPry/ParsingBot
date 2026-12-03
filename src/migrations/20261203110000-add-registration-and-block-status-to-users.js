'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(
      'ALTER TABLE `users` ADD COLUMN `isSelfRegistered` TINYINT(1) NOT NULL DEFAULT 0, ' +
      'ADD COLUMN `isBlocked` TINYINT(1) NOT NULL DEFAULT 0'
    );
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      'ALTER TABLE `users` DROP COLUMN `isBlocked`, DROP COLUMN `isSelfRegistered`'
    );
  },
};
