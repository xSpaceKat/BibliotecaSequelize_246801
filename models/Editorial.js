// Modelo Edirorial
export default (sequelize, DataTypes) => {
  const Editorial = sequelize.define('Editorial', {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    pais: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

  Editorial.associate = (models) => {
    Editorial.hasMany(models.Libro, {
      foreignKey: 'editorialId',
      as: 'libros'
    });
  };

  return Editorial;
};