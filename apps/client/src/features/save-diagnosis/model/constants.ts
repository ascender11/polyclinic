export const DIAGNOSIS_FORM_INITIAL_VALUES = {
  code: '',
  name: '',
} as const;

export const DIAGNOSIS_FORM_LABELS = {
  code: 'Код диагноза',
  name: 'Название диагноза',
  createTitle: 'Добавить диагноз',
  editTitle: 'Редактировать диагноз',
  codePlaceholder: 'Например, J06.9',
  namePlaceholder: 'Введите название диагноза',
  cancel: 'Отмена',
  submitCreate: 'Добавить диагноз',
  submitEdit: 'Сохранить изменения',
} as const;
