// Modelo Libro
export default (sequelize, DataTypes) => {
  const Libro = sequelize.define('Libro', {
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    anioPublicacion: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });

  Libro.associate = (models) => {
    Libro.belongsTo(models.Autor, {
      foreignKey: 'autorId',
      as: 'autor'
    });
    
    Libro.belongsTo(models.Editorial, {
      foreignKey: 'editorialId',
      as: 'editorial'
    });
  };

  return Libro;
};