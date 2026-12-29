module.exports = {
  InjectRepository: () => () => {},
  TypeOrmModule: {
    forRoot: () => ({
      module: 'TypeOrmModule',
    }),
    forFeature: () => ({
      module: 'TypeOrmModule',
    }),
  },
};
