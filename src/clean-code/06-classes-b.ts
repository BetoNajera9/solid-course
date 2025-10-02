(() => {
  // No aplicando el principio de responsabilidad única
  type Gender = 'M' | 'F';

  interface PersonProps {
    birthdate: Date;
    gender: Gender;
    name: string;
  }

  class Person {
    public birthdate: Date;
    public gender: Gender;
    public name: string;

    constructor({
      name,
      gender,
      birthdate
    }: PersonProps) {
      this.name = name;
      this.gender = gender;
      this.birthdate = birthdate;
    }
  }

  interface UserProps extends PersonProps {
    email: string;
    role: string;
  }

  class User extends Person {
    private lastAccess: Date
    public email: string;
    public role: string;

    constructor({
      email,
      role,
      name,
      gender,
      birthdate
    }: UserProps) {
      super({ name, gender, birthdate });

      this.email = email;
      this.role = role;
      this.birthdate = birthdate;
      this.lastAccess = new Date();
    }

    checkCredentials() {
      return true;
    }
  }

  interface UserSettingsProps extends UserProps {
    lastOpenFolder: string
    workingDirectory: string
  }

  class UserSettings extends User {
    public workingDirectory: string;
    public lastOpenFolder: string;

    constructor({
      workingDirectory,
      lastOpenFolder,
      email,
      role,
      name,
      gender,
      birthdate,
    }: UserSettingsProps) {
      super({ email, role, name, gender, birthdate });

      this.workingDirectory = workingDirectory;
      this.lastOpenFolder = lastOpenFolder;
    }
  }

  const userSettings = new UserSettings({
    workingDirectory: '/home/user/project',
    lastOpenFolder: '/home/user/project/src',
    email: 'fernando@example.com',
    role: 'admin',
    name: 'Fernando',
    gender: 'M',
    birthdate: new Date('1985-10-21')
  });

  console.log({ userSettings });

})();