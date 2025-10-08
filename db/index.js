const { Sequelize } = require('sequelize')

const sequelize = new Sequelize({
    dialect: 'sqlite',
storage: './database/database.sqlite'

})

const initiDb = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ force:false })
    } catch (error) {
        console.error(error)
    }
}

module.exports = {sequelize, initiDb}
