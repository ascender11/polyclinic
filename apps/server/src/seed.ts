import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const users = [
  {
    email: 'admin@polyclinic.local',
    password: 'Admin123!',
    role: 'ADMIN',
  },
  {
    email: 'doctor@polyclinic.local',
    password: 'Doctor123!',
    role: 'DOCTOR',
  },
  {
    email: 'registrar@polyclinic.local',
    password: 'Registrar123!',
    role: 'REGISTRAR',
  },
];

const doctors = [
  { fullName: 'Иванов Сергей Петрович', specialty: 'Терапевт', category: 'FIRST' },
  { fullName: 'Петрова Анна Викторовна', specialty: 'Кардиолог', category: 'THIRD' },
  { fullName: 'Сидоров Алексей Николаевич', specialty: 'Хирург', category: 'SECOND' },
  { fullName: 'Смирнова Елена Андреевна', specialty: 'Невролог', category: 'FIRST' },
  { fullName: 'Кузнецов Дмитрий Олегович', specialty: 'Офтальмолог', category: 'THIRD' },
  { fullName: 'Попова Мария Сергеевна', specialty: 'Дерматолог', category: 'SECOND' },
  { fullName: 'Васильев Андрей Игоревич', specialty: 'Стоматолог', category: 'FIRST' },
  { fullName: 'Соколова Ольга Владимировна', specialty: 'Эндокринолог', category: 'SECOND' },
  { fullName: 'Михайлов Павел Александрович', specialty: 'Ортопед', category: 'THIRD' },
  { fullName: 'Федорова Наталья Дмитриевна', specialty: 'Педиатр', category: 'FIRST' },
];

const diagnoses = [
  { code: 'J00', name: 'Острый назофарингит' },
  { code: 'I10', name: 'Эссенциальная гипертензия' },
  { code: 'M54.5', name: 'Боль в нижней части спины' },
  { code: 'G43.9', name: 'Мигрень неуточненная' },
  { code: 'H10.9', name: 'Конъюнктивит неуточненный' },
  { code: 'L20.9', name: 'Атопический дерматит' },
  { code: 'K29.7', name: 'Гастрит неуточненный' },
  { code: 'E11.9', name: 'Сахарный диабет второго типа' },
  { code: 'J20.9', name: 'Острый бронхит неуточненный' },
  { code: 'M25.5', name: 'Боль в суставе' },
];

const maleFirstNames = [
  'Александр',
  'Дмитрий',
  'Максим',
  'Андрей',
  'Сергей',
  'Михаил',
  'Иван',
  'Николай',
  'Павел',
  'Евгений',
  'Артем',
  'Роман',
  'Владимир',
  'Константин',
  'Олег',
];

const femaleFirstNames = [
  'Анна',
  'Мария',
  'Елена',
  'Ольга',
  'Наталья',
  'Ирина',
  'Екатерина',
  'Татьяна',
  'Светлана',
  'Юлия',
  'Анастасия',
  'Виктория',
  'Дарья',
  'Алиса',
  'Полина',
];

const maleLastNames = [
  'Иванов',
  'Петров',
  'Сидоров',
  'Смирнов',
  'Кузнецов',
  'Попов',
  'Васильев',
  'Соколов',
  'Михайлов',
  'Федоров',
];

const femaleLastNames = [
  'Иванова',
  'Петрова',
  'Сидорова',
  'Смирнова',
  'Кузнецова',
  'Попова',
  'Васильева',
  'Соколова',
  'Михайлова',
  'Федорова',
];

const maleMiddleNames = [
  'Александрович',
  'Алексеевич',
  'Андреевич',
  'Владимирович',
  'Викторович',
  'Дмитриевич',
  'Иванович',
  'Михайлович',
  'Николаевич',
  'Сергеевич',
];

const femaleMiddleNames = [
  'Александровна',
  'Алексеевна',
  'Андреевна',
  'Владимировна',
  'Викторовна',
  'Дмитриевна',
  'Ивановна',
  'Михайловна',
  'Николаевна',
  'Сергеевна',
];

const streets = [
  'Ленина',
  'Мира',
  'Советская',
  'Центральная',
  'Садовая',
  'Школьная',
  'Молодежная',
  'Набережная',
  'Парковая',
  'Полевая',
];

const purposes = [
  'Первичная консультация',
  'Повторный осмотр',
  'Профилактический осмотр',
  'Обследование',
  'Консультация по результатам анализов',
  'Назначение лечения',
];

const discounts = [0, 0, 5, 10, 15, 20];

async function seed() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is not set');
  }

  await mongoose.connect(uri);

  const db = mongoose.connection.db;

  if (!db) {
    throw new Error('MongoDB connection is not initialized');
  }

  type NumericDocument = {
    _id: number;
    [key: string]: unknown;
  };

  type UserDocument = {
    _id: number;
    email: string;
    passwordHash: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
  };

  type CounterDocument = {
    _id: string;
    seq: number;
  };

  const usersCollection = db.collection<UserDocument>('users');
  const countersCollection = db.collection<CounterDocument>('counters');

  const seededCollections = ['appointments', 'diagnoses', 'patients', 'doctors'];

  for (const name of seededCollections) {
    await db.collection<NumericDocument>(name).deleteMany({});
  }

  const existingUsers = await usersCollection.find().toArray();

  const maxExistingUserId = existingUsers.reduce(
    (max, user) => (typeof user._id === 'number' ? Math.max(max, user._id) : max),
    0
  );

  const userCounter = (await countersCollection.findOne({
    _id: 'users',
  })) as { seq?: number } | null;

  let nextUserId = Math.max(maxExistingUserId, userCounter?.seq ?? 0);

  for (const user of users) {
    const passwordHash = await bcrypt.hash(user.password, 12);
    const existingUser = await usersCollection.findOne({
      email: user.email,
    });

    if (existingUser) {
      await usersCollection.updateOne(
        { _id: existingUser._id },
        {
          $set: {
            passwordHash,
            role: user.role,
            updatedAt: new Date(),
          },
        }
      );
    } else {
      nextUserId += 1;

      await usersCollection.insertOne({
        _id: nextUserId,
        email: user.email,
        passwordHash,
        role: user.role,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  }

  await countersCollection.updateOne({ _id: 'users' }, { $set: { seq: nextUserId } }, { upsert: true });

  const doctorsData = doctors.map((doctor, index) => ({
    _id: index + 1,
    ...doctor,
  }));

  const diagnosesData = diagnoses.map((diagnosis, index) => ({
    _id: index + 1,
    ...diagnosis,
  }));

  const patientsData = Array.from({ length: 30 }, (_, index) => {
    const isFemale = index % 2 === 1;

    const firstName = isFemale
      ? femaleFirstNames[index % femaleFirstNames.length]
      : maleFirstNames[index % maleFirstNames.length];

    const lastName = isFemale
      ? femaleLastNames[index % femaleLastNames.length]
      : maleLastNames[index % maleLastNames.length];

    const middleName = isFemale
      ? femaleMiddleNames[index % femaleMiddleNames.length]
      : maleMiddleNames[index % maleMiddleNames.length];

    const birthYear = 1950 + ((index * 7) % 55);
    const birthMonth = index % 12;
    const birthDay = (index % 28) + 1;

    return {
      _id: index + 1,
      medicalCardNumber: `MC-2026-${String(index + 1).padStart(4, '0')}`,
      fullName: `${lastName} ${firstName} ${middleName}`,
      birthDate: new Date(birthYear, birthMonth, birthDay),
      address: `г. Москва, ул. ${streets[index % streets.length]}, д. ${index + 1}`,
      gender: isFemale ? 'FEMALE' : 'MALE',
      discount: discounts[index % discounts.length],
    };
  });

  const now = new Date();

  const appointmentsData = Array.from({ length: 60 }, (_, index) => {
    const visitDate = new Date(now);

    visitDate.setDate(visitDate.getDate() + (index % 31) - 15);
    visitDate.setHours(8 + (index % 10), (index % 4) * 15, 0, 0);

    return {
      _id: index + 1,
      ticketNumber: 10001 + index,
      visitDate,
      purpose: purposes[index % purposes.length],
      cost: 1000 + (index % 8) * 250,
      doctorId: doctorsData[(index * 3 + 1) % doctorsData.length]._id,
      patientId: patientsData[index % patientsData.length]._id,
      diagnosisId: diagnosesData[index % diagnosesData.length]._id,
    };
  });

  await db.collection<NumericDocument>('doctors').insertMany(doctorsData);
  await db.collection<NumericDocument>('diagnoses').insertMany(diagnosesData);
  await db.collection<NumericDocument>('patients').insertMany(patientsData);
  await db.collection<NumericDocument>('appointments').insertMany(appointmentsData);

  const counters = [
    ['doctors', doctorsData.length],
    ['patients', patientsData.length],
    ['diagnoses', diagnosesData.length],
    ['appointments', appointmentsData.length],
  ] as const;

  for (const [name, seq] of counters) {
    await countersCollection.updateOne({ _id: name }, { $set: { seq } }, { upsert: true });
  }

  console.log('Database seeded successfully');
  console.log(`Users: ${users.length}`);
  console.log(`Doctors: ${doctorsData.length}`);
  console.log(`Patients: ${patientsData.length}`);
  console.log(`Diagnoses: ${diagnosesData.length}`);
  console.log(`Appointments: ${appointmentsData.length}`);
}

seed()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
