import { ArrowRight, CalendarDays, ClipboardList, Stethoscope, Users } from 'lucide-react';
import { Link } from 'react-router';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

import { HOME_SECTIONS } from '../model/constants';

const SECTION_ICONS = {
  stethoscope: Stethoscope,
  users: Users,
  'calendar-days': CalendarDays,
  'clipboard-list': ClipboardList,
};

export const Home = () => (
  <div className="space-y-8">
    <section className="from-primary text-primary-foreground overflow-hidden rounded-2xl bg-linear-to-r to-blue-500 px-6 py-10 sm:px-10">
      <p className="text-primary-foreground/70 text-sm font-medium">ИНФОРМАЦИОННАЯ СИСТЕМА</p>

      <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">Управление поликлиникой</h2>

      <p className="text-primary-foreground/80 mt-3 max-w-xl text-sm leading-6 sm:text-base">
        Единое пространство для управления врачами, пациентами, медицинскими приёмами и диагнозами.
      </p>
    </section>

    <section className="space-y-4">
      <div>
        <h2 className="text-foreground text-xl font-semibold">Разделы системы</h2>
        <p className="text-muted-foreground mt-1 text-sm">Выберите раздел для продолжения работы</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {HOME_SECTIONS.map((section) => {
          const Icon = SECTION_ICONS[section.icon];

          return (
            <Link key={section.path} to={section.path} className="group min-w-0">
              <Card className="group-hover:border-primary/30 group-hover:shadow-foreground/5 h-full transition-all group-hover:-translate-y-1 group-hover:shadow-lg">
                <CardContent className="flex h-full flex-col p-5">
                  <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground flex size-12 items-center justify-center rounded-xl transition-colors">
                    <Icon className="size-6" />
                  </div>

                  <CardTitle className="mt-5">{section.title}</CardTitle>

                  <CardDescription className="mt-2 min-h-12 leading-6">{section.description}</CardDescription>

                  <div className="text-primary mt-auto flex items-center gap-2 pt-4 text-sm font-medium">
                    Перейти
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>

    <Card>
      <CardHeader>
        <CardTitle>О системе</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground max-w-3xl text-sm leading-7">
          Система предназначена для автоматизации работы поликлиники. Она позволяет вести учёт врачей и пациентов,
          регистрировать посещения по талонам, хранить диагнозы и информацию о стоимости медицинских услуг.
        </p>
      </CardContent>
    </Card>
  </div>
);
