import User from './User.js';
import Teacher from './Teacher.js';
import School from './School.js';
import Class from './Class.js';
import ClassEnrollment from './ClassEnrollment.js';
import Student from './Student.js';

const models = { User, Teacher, School, Class, ClassEnrollment, Student };

Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

export { User, Teacher, School, Class, ClassEnrollment, Student };
