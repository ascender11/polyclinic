import { Link, useParams } from 'react-router';

import { doctorCategoryConfig } from '@/entities/doctor';

import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Spinner } from '@/shared/ui/spinner';

import { useDoctorDetails } from '../model/use-doctor-details';

export const DoctorDetailsPage = () => {
  const { id } = useParams();
  const { doctor, isLoading, error, retry } = useDoctorDetails(id);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="text-muted-foreground flex items-center justify-center gap-3 py-20">
          <Spinner className="size-5" />
          Загрузка профиля врача...
        </CardContent>
      </Card>
    );
  }

  if (error || !doctor) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center p-8 text-center">
          <p className="text-destructive font-medium">{error ?? 'Врач не найден'}</p>

          <Button type="button" variant="outline" onClick={retry} className="mt-4">
            Попробовать снова
          </Button>

          <Link to="/doctors" className="text-muted-foreground hover:text-foreground mt-4 text-sm transition">
            Вернуться к списку врачей
          </Link>
        </CardContent>
      </Card>
    );
  }

  const category = doctorCategoryConfig[doctor.category];

  return (
    <div className="space-y-6">
      <Link
        to="/doctors"
        className="text-primary hover:text-primary/80 inline-flex items-center gap-2 text-sm font-medium transition"
      >
        <span aria-hidden="true">←</span>К списку врачей
      </Link>

      <Card className="gap-0">
        <div className="from-primary h-32 bg-linear-to-r to-indigo-500" />

        <CardContent className="px-6 pb-8 sm:px-8">
          <div className="-mt-16 flex flex-col gap-6 sm:flex-row sm:items-end">
            <img
              src={`https://i.pravatar.cc/400?img=${(doctor.id % 70) + 1}`}
              alt={`Фотография врача ${doctor.fullName}`}
              className="border-card bg-muted size-32 rounded-2xl border-4 object-cover shadow-md"
            />

            <div className="pb-1">
              <h2 className="text-foreground text-2xl font-bold tracking-tight">{doctor.fullName}</h2>
              <p className="text-muted-foreground mt-1">{doctor.specialty}</p>
            </div>
          </div>

          <div className="mt-8 border-t pt-6">
            <CardHeader className="p-0">
              <CardTitle>Информация о враче</CardTitle>
            </CardHeader>

            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground text-sm">ФИО</dt>
                <dd className="text-foreground mt-1 font-medium">{doctor.fullName}</dd>
              </div>

              <div>
                <dt className="text-muted-foreground text-sm">Специальность</dt>
                <dd className="text-foreground mt-1 font-medium">{doctor.specialty}</dd>
              </div>

              <div>
                <dt className="text-muted-foreground text-sm">Категория</dt>
                <dd className="mt-2">
                  <Badge variant="outline" className={category.badgeClass}>
                    {category.label}
                  </Badge>
                </dd>
              </div>

              <div>
                <dt className="text-muted-foreground text-sm">Идентификатор</dt>
                <dd className="text-foreground mt-1 font-medium">{doctor.id}</dd>
              </div>
            </dl>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
