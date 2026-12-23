const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/profiles.json');

const readData = () => {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
};

const writeData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
};

const getAll = () => readData();

const getById = (id) => {
  const profiles = readData();
  return profiles.find((p) => p.id === id);
};

const create = (profileData) => {
  const profiles = readData();
  const newProfile = {
    id: Date.now().toString(),
    name: profileData.name,
    email: profileData.email,
    title: profileData.title,
    biography: profileData.biography,
    skills: Array.isArray(profileData.skills) ? profileData.skills : []
  };
  profiles.push(newProfile);
  writeData(profiles);
  return newProfile;
};

const update = (id, updatedData) => {
  const profiles = readData();
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  profiles[index] = {
    ...profiles[index],
    name: updatedData.name,
    email: updatedData.email,
    title: updatedData.title,
    biography: updatedData.biography,
    skills: Array.isArray(updatedData.skills)
      ? updatedData.skills
      : profiles[index].skills
  };

  writeData(profiles);
  return profiles[index];
};

const remove = (id) => {
  const profiles = readData();
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;

  profiles.splice(index, 1);
  writeData(profiles);
  return true;
};

module.exports = { getAll, getById, create, update, remove }; 