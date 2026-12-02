import { Link, useParams } from 'react-router';

import { doctorCategoryConfig } from '@/entities/doctor';

import { useDoctorDetails } from '../model/use-doctor-details';

export const DoctorDetailsPage = () => {
  const { id } = useParams();
  const { doctor, isLoading, error, retry } = useDoctorDetails(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 text-slate-500">
        <div className="mr-3 size-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
        Загрузка профиля врача...
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-medium text-red-600">{error ?? 'Врач не найден'}</p>

        <button type="button" onClick={retry} className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700">
          Попробовать снова
        </button>

        <div className="mt-4">
          <Link to="/doctors" className="text-sm text-slate-500 hover:text-slate-900">
            Вернуться к списку врачей
          </Link>
        </div>
      </div>
    );
  }

  const category = doctorCategoryConfig[doctor.category];

  return (
    <div className="space-y-6">
      <Link
        to="/doctors"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-700"
      >
        <span aria-hidden="true">←</span>К списку врачей
      </Link>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-32 bg-linear-to-r from-blue-600 to-indigo-500" />

        <div className="px-6 pb-8 sm:px-8">
          <div className="-mt-16 flex flex-col gap-6 sm:flex-row sm:items-end">
            <img
              src={`https://i.pravatar.cc/400?img=${(doctor.id % 70) + 1}`}
              alt={`Фотография врача ${doctor.fullName}`}
              className="size-32 rounded-2xl border-4 border-white bg-slate-100 object-cover shadow-md"
            />

            <div className="pb-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{doctor.fullName}</h2>
              <p className="mt-1 text-slate-500">{doctor.specialty}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="text-lg font-semibold text-slate-900">Информация о враче</h3>

            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-500">ФИО</dt>
                <dd className="mt-1 font-medium text-slate-900">{doctor.fullName}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">Специальность</dt>
                <dd className="mt-1 font-medium text-slate-900">{doctor.specialty}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">Категория</dt>
                <dd className="mt-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ring-1 ring-inset ${category.badgeClass}`}
                  >
                    {category.label}
                  </span>
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">Идентификатор</dt>
                <dd className="mt-1 font-medium text-slate-900">{doctor.id}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
};
