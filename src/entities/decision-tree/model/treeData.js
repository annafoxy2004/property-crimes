// Полное дерево решений для квалификации преступлений против собственности
// Статьи 205-212 УК КР

export const decisionTree = {
  id: 'root',
  step: 1,
  stepName: 'Предмет посягательства',
  question: 'Было ли посягательство на чужое имущество?',
  hint: 'Чужое имущество — имущество, не принадлежащее виновному на праве собственности',
  options: [
    {
      label: 'Нет',
      value: 'no',
      result: {
        article: 'none',
        conclusion: 'Преступление не относится к категории преступлений против собственности',
        recommendation: 'Рассмотрите иные составы преступлений (против личности, общественной безопасности и др.)'
      }
    },
    {
      label: 'Да',
      value: 'yes',
      next: {
        id: 'property_value',
        step: 1,
        stepName: 'Предмет посягательства',
        question: 'Имеет ли имущество имущественную ценность?',
        hint: 'Имущественная ценность — способность удовлетворять потребности, иметь стоимость',
        options: [
          {
            label: 'Нет (мусор, бесхозный хлам)',
            value: 'no',
            result: {
              article: 'none',
              conclusion: 'Состав преступления против собственности отсутствует',
              recommendation: 'Имущество без ценности не может быть предметом хищения'
            }
          },
          {
            label: 'Да',
            value: 'yes',
            next: {
              id: 'seizure',
              step: 2,
              stepName: 'Характер действий',
              question: 'Было ли изъятие имущества у собственника/владельца?',
              hint: 'Изъятие — фактическое завладение имуществом, выведение его из владения собственника',
              options: [
                {
                  label: 'Нет',
                  value: 'no',
                  result: {
                    article: '216',
                    conclusion: 'Причинение имущественного ущерба путём обмана или злоупотребления доверием',
                    recommendation: 'Квалифицировать по ст. 216 УК КР — причинение имущественного ущерба'
                  }
                },
                {
                  label: 'Да',
                  value: 'yes',
                  next: {
                    id: 'theft_purpose',
                    step: 2,
                    stepName: 'Характер действий',
                    question: 'Была ли цель обращения имущества в собственную пользу или пользу третьих лиц?',
                    hint: 'Корыстная цель — стремление извлечь материальную выгоду',
                    options: [
                      {
                        label: 'Нет',
                        value: 'no',
                        next: {
                          id: 'vehicle_check',
                          step: 4,
                          stepName: 'Частные составы',
                          question: 'Является ли предметом транспортное средство?',
                          hint: 'Временное пользование без цели хищения',
                          options: [
                            {
                              label: 'Да',
                              value: 'yes',
                              result: {
                                article: '211',
                                conclusion: 'Угон транспортного средства',
                                recommendation: 'Квалифицировать по ст. 211 УК КР — неправомерное завладение транспортным средством без цели хищения (угон)'
                              }
                            },
                            {
                              label: 'Нет',
                              value: 'no',
                              result: {
                                article: 'none',
                                conclusion: 'Требуется дополнительный анализ состава',
                                recommendation: 'Возможно самоуправство или иной состав. Необходима дополнительная квалификация'
                              }
                            }
                          ]
                        }
                      },
                      {
                        label: 'Да',
                        value: 'yes',
                        next: {
                          id: 'entrusted',
                          step: 2,
                          stepName: 'Характер действий',
                          question: 'Было ли имущество вверено обвиняемому?',
                          hint: 'Вверено — передано по договору, по службе, по должности, на хранение с правомочиями по распоряжению',
                          options: [
                            {
                              label: 'Да (по договору, службе, должности, хранению)',
                              value: 'yes',
                              next: {
                                id: 'appropriation_qualifiers',
                                step: 5,
                                stepName: 'Квалифицирующие признаки',
                                question: 'Выберите квалифицирующие признаки присвоения/растраты:',
                                hint: 'Множественный выбор для определения части статьи',
                                multiSelect: true,
                                options: [
                                  { label: 'Без квалифицирующих признаков', value: 'basic' },
                                  { label: 'С причинением значительного ущерба', value: 'significant_damage' },
                                  { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
                                  { label: 'Лицом с использованием служебного положения', value: 'official_position' },
                                  { label: 'В крупном размере', value: 'large_scale' },
                                  { label: 'Организованной группой', value: 'organized_group' },
                                  { label: 'В особо крупном размере', value: 'extra_large_scale' }
                                ],
                                calculateResult: (selected) => {
                                  let part = '1';
                                  if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
                                    part = '4';
                                  } else if (selected.includes('large_scale')) {
                                    part = '3';
                                  } else if (selected.includes('significant_damage') || selected.includes('group_conspiracy') || selected.includes('official_position')) {
                                    part = '2';
                                  }
                                  return {
                                    article: '210',
                                    part,
                                    conclusion: `Присвоение или растрата (ч.${part} ст.210 УК КР)`,
                                    qualifiers: selected
                                  };
                                }
                              }
                            },
                            {
                              label: 'Нет',
                              value: 'no',
                              next: {
                                id: 'violence_dangerous',
                                step: 3,
                                stepName: 'Способ совершения — Насилие',
                                question: 'Применялось ли насилие, опасное для жизни или здоровья, либо угроза такого насилия?',
                                hint: 'Нож, удушение, оружие, удар по голове, угроза убийством — любые действия, создающие реальную опасность',
                                options: [
                                  {
                                    label: 'Да',
                                    value: 'yes',
                                    next: {
                                      id: 'robbery_qualifiers',
                                      step: 5,
                                      stepName: 'Квалифицирующие признаки',
                                      question: 'Выберите квалифицирующие признаки разбоя:',
                                      multiSelect: true,
                                      options: [
                                        { label: 'Без квалифицирующих признаков', value: 'basic' },
                                        { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
                                        { label: 'С применением оружия или предметов, используемых в качестве оружия', value: 'weapon' },
                                        { label: 'С проникновением в жилище, помещение, хранилище', value: 'penetration' },
                                        { label: 'В крупном размере', value: 'large_scale' },
                                        { label: 'Организованной группой', value: 'organized_group' },
                                        { label: 'В особо крупном размере', value: 'extra_large_scale' },
                                        { label: 'С причинением тяжкого вреда здоровью', value: 'severe_harm' }
                                      ],
                                      calculateResult: (selected) => {
                                        let part = '1';
                                        if (selected.includes('extra_large_scale') || selected.includes('severe_harm') || selected.includes('organized_group')) {
                                          part = '4';
                                        } else if (selected.includes('large_scale') || selected.includes('penetration')) {
                                          part = '3';
                                        } else if (selected.includes('group_conspiracy') || selected.includes('weapon')) {
                                          part = '2';
                                        }
                                        return {
                                          article: '207',
                                          part,
                                          conclusion: `Разбой (ч.${part} ст.207 УК КР)`,
                                          qualifiers: selected
                                        };
                                      }
                                    }
                                  },
                                  {
                                    label: 'Нет',
                                    value: 'no',
                                    next: {
                                      id: 'violence_non_dangerous',
                                      step: 3,
                                      stepName: 'Способ совершения — Насилие',
                                      question: 'Было ли насилие, неопасное для жизни и здоровья?',
                                      hint: 'Рывок, толчок, удержание руки, резкий удар без последствий — физическое воздействие без угрозы жизни',
                                      options: [
                                        {
                                          label: 'Да',
                                          value: 'yes',
                                          next: {
                                            id: 'violence_purpose',
                                            step: 3,
                                            stepName: 'Способ совершения — Насилие',
                                            question: 'Насилие применялось для немедленного завладения имуществом?',
                                            hint: 'Цель насилия — сразу получить имущество, а не вынудить передать позже',
                                            options: [
                                              {
                                                label: 'Да',
                                                value: 'yes',
                                                next: {
                                                  id: 'robbery_with_violence_qualifiers',
                                                  step: 5,
                                                  stepName: 'Квалифицирующие признаки',
                                                  question: 'Выберите квалифицирующие признаки грабежа с насилием:',
                                                  multiSelect: true,
                                                  options: [
                                                    { label: 'Применение насилия (основной признак)', value: 'violence' },
                                                    { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
                                                    { label: 'С проникновением в жилище, помещение, хранилище', value: 'penetration' },
                                                    { label: 'В крупном размере', value: 'large_scale' },
                                                    { label: 'Организованной группой', value: 'organized_group' },
                                                    { label: 'В особо крупном размере', value: 'extra_large_scale' }
                                                  ],
                                                  calculateResult: (selected) => {
                                                    let part = '3'; // Насилие само по себе ч.3
                                                    if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
                                                      part = '4';
                                                    }
                                                    return {
                                                      article: '206',
                                                      part,
                                                      conclusion: `Грабёж с применением насилия (ч.${part} ст.206 УК КР)`,
                                                      qualifiers: selected
                                                    };
                                                  }
                                                }
                                              },
                                              {
                                                label: 'Нет (для принуждения к передаче в будущем)',
                                                value: 'no',
                                                next: {
                                                  id: 'extortion_qualifiers',
                                                  step: 5,
                                                  stepName: 'Квалифицирующие признаки',
                                                  question: 'Выберите квалифицирующие признаки вымогательства:',
                                                  multiSelect: true,
                                                  options: [
                                                    { label: 'Без квалифицирующих признаков', value: 'basic' },
                                                    { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
                                                    { label: 'С применением насилия', value: 'violence' },
                                                    { label: 'В крупном размере', value: 'large_scale' },
                                                    { label: 'Организованной группой', value: 'organized_group' },
                                                    { label: 'В особо крупном размере', value: 'extra_large_scale' },
                                                    { label: 'С причинением тяжкого вреда здоровью', value: 'severe_harm' }
                                                  ],
                                                  calculateResult: (selected) => {
                                                    let part = '1';
                                                    if (selected.includes('extra_large_scale') || selected.includes('severe_harm') || selected.includes('organized_group')) {
                                                      part = '4';
                                                    } else if (selected.includes('large_scale')) {
                                                      part = '3';
                                                    } else if (selected.includes('group_conspiracy') || selected.includes('violence')) {
                                                      part = '2';
                                                    }
                                                    return {
                                                      article: '208',
                                                      part,
                                                      conclusion: `Вымогательство (ч.${part} ст.208 УК КР)`,
                                                      qualifiers: selected
                                                    };
                                                  }
                                                }
                                              }
                                            ]
                                          }
                                        },
                                        {
                                          label: 'Нет',
                                          value: 'no',
                                          next: {
                                            id: 'demand',
                                            step: 3,
                                            stepName: 'Способ совершения — Угроза/Требование',
                                            question: 'Было ли требование передачи имущества?',
                                            hint: 'Требование — настойчивое заявление о необходимости передать имущество',
                                            options: [
                                              {
                                                label: 'Да',
                                                value: 'yes',
                                                next: {
                                                  id: 'threat_based',
                                                  step: 3,
                                                  stepName: 'Способ совершения — Угроза/Требование',
                                                  question: 'Основано ли требование на угрозе?',
                                                  hint: 'Угроза причинения вреда, разглашения тайны, уничтожения имущества или любого насилия',
                                                  options: [
                                                    {
                                                      label: 'Да',
                                                      value: 'yes',
                                                      next: {
                                                        id: 'extortion_qualifiers_2',
                                                        step: 5,
                                                        stepName: 'Квалифицирующие признаки',
                                                        question: 'Выберите квалифицирующие признаки вымогательства:',
                                                        multiSelect: true,
                                                        options: [
                                                          { label: 'Без квалифицирующих признаков', value: 'basic' },
                                                          { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
                                                          { label: 'С применением насилия', value: 'violence' },
                                                          { label: 'В крупном размере', value: 'large_scale' },
                                                          { label: 'Организованной группой', value: 'organized_group' },
                                                          { label: 'В особо крупном размере', value: 'extra_large_scale' },
                                                          { label: 'С причинением тяжкого вреда здоровью', value: 'severe_harm' }
                                                        ],
                                                        calculateResult: (selected) => {
                                                          let part = '1';
                                                          if (selected.includes('extra_large_scale') || selected.includes('severe_harm') || selected.includes('organized_group')) {
                                                            part = '4';
                                                          } else if (selected.includes('large_scale')) {
                                                            part = '3';
                                                          } else if (selected.includes('group_conspiracy') || selected.includes('violence')) {
                                                            part = '2';
                                                          }
                                                          return {
                                                            article: '208',
                                                            part,
                                                            conclusion: `Вымогательство (ч.${part} ст.208 УК КР)`,
                                                            qualifiers: selected
                                                          };
                                                        }
                                                      }
                                                    },
                                                    {
                                                      label: 'Нет',
                                                      value: 'no',
                                                      next: 'deception_check'
                                                    }
                                                  ]
                                                }
                                              },
                                              {
                                                label: 'Нет',
                                                value: 'no',
                                                next: 'deception_check'
                                              }
                                            ]
                                          }
                                        }
                                      ]
                                    }
                                  }
                                ]
                              }
                            }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  ]
};

// Блок проверки обмана
export const deceptionCheck = {
  id: 'deception_check',
  step: 3,
  stepName: 'Способ совершения — Обман',
  question: 'Использовался ли обман?',
  hint: 'Ложные сведения, сокрытие фактов, фальшивые документы, притворная сделка',
  options: [
    {
      label: 'Да',
      value: 'yes',
      next: {
        id: 'fraud_qualifiers',
        step: 5,
        stepName: 'Квалифицирующие признаки',
        question: 'Выберите квалифицирующие признаки мошенничества:',
        multiSelect: true,
        options: [
          { label: 'Без квалифицирующих признаков', value: 'basic' },
          { label: 'С причинением значительного ущерба', value: 'significant_damage' },
          { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
          { label: 'Лицом с использованием служебного положения', value: 'official_position' },
          { label: 'С использованием ИКТ', value: 'ict' },
          { label: 'В крупном размере', value: 'large_scale' },
          { label: 'Организованной группой', value: 'organized_group' },
          { label: 'В особо крупном размере', value: 'extra_large_scale' }
        ],
        calculateResult: (selected) => {
          let part = '1';
          let article = '209';
          
          // Если использовались ИКТ, возможно ст. 209-1
          if (selected.includes('ict')) {
            article = '209-1';
            if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
              part = '3';
            } else if (selected.includes('large_scale') || selected.includes('group_conspiracy')) {
              part = '2';
            }
          } else {
            if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
              part = '4';
            } else if (selected.includes('large_scale')) {
              part = '3';
            } else if (selected.includes('significant_damage') || selected.includes('group_conspiracy') || selected.includes('official_position')) {
              part = '2';
            }
          }
          
          return {
            article,
            part,
            conclusion: `${article === '209-1' ? 'Компьютерное мошенничество' : 'Мошенничество'} (ч.${part} ст.${article} УК КР)`,
            qualifiers: selected
          };
        }
      }
    },
    {
      label: 'Нет',
      value: 'no',
      next: {
        id: 'trust_abuse',
        step: 3,
        stepName: 'Способ совершения — Обман',
        question: 'Использовалось ли злоупотребление доверием?',
        hint: 'Передали имущество добровольно, думая что его вернут; лже-предприниматели; "деньги на хранение"; "занял и пропал"',
        options: [
          {
            label: 'Да',
            value: 'yes',
            next: {
              id: 'fraud_trust_qualifiers',
              step: 5,
              stepName: 'Квалифицирующие признаки',
              question: 'Выберите квалифицирующие признаки мошенничества:',
              multiSelect: true,
              options: [
                { label: 'Без квалифицирующих признаков', value: 'basic' },
                { label: 'С причинением значительного ущерба', value: 'significant_damage' },
                { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
                { label: 'Лицом с использованием служебного положения', value: 'official_position' },
                { label: 'В крупном размере', value: 'large_scale' },
                { label: 'Организованной группой', value: 'organized_group' },
                { label: 'В особо крупном размере', value: 'extra_large_scale' }
              ],
              calculateResult: (selected) => {
                let part = '1';
                if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
                  part = '4';
                } else if (selected.includes('large_scale')) {
                  part = '3';
                } else if (selected.includes('significant_damage') || selected.includes('group_conspiracy') || selected.includes('official_position')) {
                  part = '2';
                }
                return {
                  article: '209',
                  part,
                  conclusion: `Мошенничество путём злоупотребления доверием (ч.${part} ст.209 УК КР)`,
                  qualifiers: selected
                };
              }
            }
          },
          {
            label: 'Нет',
            value: 'no',
            next: 'seizure_method'
          }
        ]
      }
    }
  ]
};

// Блок проверки способа изъятия
export const seizureMethod = {
  id: 'seizure_method',
  step: 3,
  stepName: 'Способ совершения — Характер изъятия',
  question: 'Изъятие происходило тайно от собственника и окружающих?',
  hint: 'Потерпевший не видел; видел, но думал что действия законны; заметил только после утраты',
  options: [
    {
      label: 'Да',
      value: 'yes',
      next: 'theft_special_checks'
    },
    {
      label: 'Нет',
      value: 'no',
      next: {
        id: 'open_seizure',
        step: 3,
        stepName: 'Способ совершения — Характер изъятия',
        question: 'Изъятие происходило открыто, в присутствии потерпевшего или третьих лиц?',
        hint: 'Без насилия, без угрозы — виновный осознаёт, что его видят',
        options: [
          {
            label: 'Да',
            value: 'yes',
            next: 'robbery_special_checks'
          },
          {
            label: 'Нет',
            value: 'no',
            next: 'special_subjects'
          }
        ]
      }
    }
  ]
};

// Специальные проверки для кражи
export const theftSpecialChecks = {
  id: 'theft_special_checks',
  step: 4,
  stepName: 'Частные составы',
  question: 'Является ли предметом скот?',
  hint: 'Скот — сельскохозяйственные животные (КРС, лошади, овцы, козы и др.)',
  options: [
    {
      label: 'Да',
      value: 'yes',
      next: {
        id: 'cattle_theft_qualifiers',
        step: 5,
        stepName: 'Квалифицирующие признаки',
        question: 'Выберите квалифицирующие признаки скотокрадства:',
        multiSelect: true,
        options: [
          { label: 'Без квалифицирующих признаков', value: 'basic' },
          { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
          { label: 'В крупном размере', value: 'large_scale' },
          { label: 'Организованной группой', value: 'organized_group' },
          { label: 'В особо крупном размере', value: 'extra_large_scale' }
        ],
        calculateResult: (selected) => {
          let part = '1';
          if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
            part = '3';
          } else if (selected.includes('large_scale') || selected.includes('group_conspiracy')) {
            part = '2';
          }
          return {
            article: '205-1',
            part,
            conclusion: `Скотокрадство (ч.${part} ст.205-1 УК КР)`,
            qualifiers: selected
          };
        }
      }
    },
    {
      label: 'Нет',
      value: 'no',
      next: {
        id: 'theft_qualifiers',
        step: 5,
        stepName: 'Квалифицирующие признаки',
        question: 'Выберите квалифицирующие признаки кражи:',
        multiSelect: true,
        options: [
          { label: 'Без квалифицирующих признаков', value: 'basic' },
          { label: 'С причинением значительного ущерба', value: 'significant_damage' },
          { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
          { label: 'С проникновением в жилище, помещение, хранилище', value: 'penetration' },
          { label: 'С использованием ИКТ', value: 'ict' },
          { label: 'В крупном размере', value: 'large_scale' },
          { label: 'Организованной группой', value: 'organized_group' },
          { label: 'В особо крупном размере', value: 'extra_large_scale' }
        ],
        calculateResult: (selected) => {
          let part = '1';
          if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
            part = '4';
          } else if (selected.includes('large_scale') || selected.includes('penetration') || selected.includes('ict')) {
            part = '3';
          } else if (selected.includes('significant_damage') || selected.includes('group_conspiracy')) {
            part = '2';
          }
          return {
            article: '205',
            part,
            conclusion: `Кража (ч.${part} ст.205 УК КР)`,
            qualifiers: selected
          };
        }
      }
    }
  ]
};

// Специальные проверки для грабежа
export const robberySpecialChecks = {
  id: 'robbery_special_checks',
  step: 5,
  stepName: 'Квалифицирующие признаки',
  question: 'Выберите квалифицирующие признаки грабежа:',
  multiSelect: true,
  options: [
    { label: 'Без квалифицирующих признаков', value: 'basic' },
    { label: 'Группой лиц по предварительному сговору', value: 'group_conspiracy' },
    { label: 'С проникновением в жилище, помещение, хранилище', value: 'penetration' },
    { label: 'В крупном размере', value: 'large_scale' },
    { label: 'Организованной группой', value: 'organized_group' },
    { label: 'В особо крупном размере', value: 'extra_large_scale' }
  ],
  calculateResult: (selected) => {
    let part = '1';
    if (selected.includes('extra_large_scale') || selected.includes('organized_group')) {
      part = '4';
    } else if (selected.includes('large_scale') || selected.includes('penetration')) {
      part = '3';
    } else if (selected.includes('group_conspiracy')) {
      part = '2';
    }
    return {
      article: '206',
      part,
      conclusion: `Грабёж (ч.${part} ст.206 УК КР)`,
      qualifiers: selected
    };
  }
};

// Специальные субъекты (земля, угон)
export const specialSubjects = {
  id: 'special_subjects',
  step: 4,
  stepName: 'Частные составы',
  question: 'Является ли предметом земельный участок?',
  hint: 'Самовольное занятие чужого земельного участка',
  options: [
    {
      label: 'Да',
      value: 'yes',
      result: {
        article: '212',
        conclusion: 'Самовольное занятие земельного участка',
        recommendation: 'Квалифицировать по ст. 212 УК КР'
      }
    },
    {
      label: 'Нет',
      value: 'no',
      result: {
        article: 'none',
        conclusion: 'Требуется дополнительный анализ',
        recommendation: 'Состав не определён однозначно. Необходима дополнительная юридическая оценка обстоятельств дела.'
      }
    }
  ]
};

// Карта для связывания блоков
export const treeBlocks = {
  root: decisionTree,
  deception_check: deceptionCheck,
  seizure_method: seizureMethod,
  theft_special_checks: theftSpecialChecks,
  robbery_special_checks: robberySpecialChecks,
  special_subjects: specialSubjects
};

// Информация о статьях
export const articlesInfo = {
  '205': {
    title: 'Кража (ст. 205 УК КР)',
    description: 'Тайное хищение чужого имущества',
    parts: {
      '1': 'Основной состав',
      '2': 'С причинением значительного ущерба / группой лиц по предварительному сговору',
      '3': 'С проникновением в жилище / в крупном размере / с использованием ИКТ',
      '4': 'Организованной группой / в особо крупном размере'
    }
  },
  '205-1': {
    title: 'Скотокрадство (ст. 205-1 УК КР)',
    description: 'Тайное хищение скота',
    parts: {
      '1': 'Основной состав',
      '2': 'Группой лиц по предварительному сговору / в крупном размере',
      '3': 'Организованной группой / в особо крупном размере'
    }
  },
  '206': {
    title: 'Грабёж (ст. 206 УК КР)',
    description: 'Открытое хищение чужого имущества',
    parts: {
      '1': 'Основной состав',
      '2': 'Группой лиц по предварительному сговору',
      '3': 'С применением насилия / с проникновением / в крупном размере',
      '4': 'Организованной группой / в особо крупном размере'
    }
  },
  '207': {
    title: 'Разбой (ст. 207 УК КР)',
    description: 'Нападение с применением насилия, опасного для жизни или здоровья',
    parts: {
      '1': 'Основной состав',
      '2': 'Группой лиц по предварительному сговору / с применением оружия',
      '3': 'С проникновением в жилище / в крупном размере',
      '4': 'Организованной группой / в особо крупном размере / с причинением тяжкого вреда здоровью'
    }
  },
  '208': {
    title: 'Вымогательство (ст. 208 УК КР)',
    description: 'Требование передачи имущества под угрозой',
    parts: {
      '1': 'Основной состав',
      '2': 'Группой лиц по предварительному сговору / с применением насилия',
      '3': 'В крупном размере',
      '4': 'Организованной группой / в особо крупном размере / с причинением тяжкого вреда здоровью'
    }
  },
  '209': {
    title: 'Мошенничество (ст. 209 УК КР)',
    description: 'Хищение путём обмана или злоупотребления доверием',
    parts: {
      '1': 'Основной состав',
      '2': 'С причинением значительного ущерба / группой лиц / с использованием служебного положения',
      '3': 'В крупном размере',
      '4': 'Организованной группой / в особо крупном размере'
    }
  },
  '209-1': {
    title: 'Компьютерное мошенничество (ст. 209-1 УК КР)',
    description: 'Мошенничество с использованием информационных технологий',
    parts: {
      '1': 'Основной состав',
      '2': 'Группой лиц по предварительному сговору / в крупном размере',
      '3': 'Организованной группой / в особо крупном размере'
    }
  },
  '210': {
    title: 'Присвоение или растрата (ст. 210 УК КР)',
    description: 'Хищение вверенного имущества',
    parts: {
      '1': 'Основной состав',
      '2': 'С причинением значительного ущерба / группой лиц / с использованием служебного положения',
      '3': 'В крупном размере',
      '4': 'Организованной группой / в особо крупном размере'
    }
  },
  '211': {
    title: 'Угон (ст. 211 УК КР)',
    description: 'Неправомерное завладение транспортным средством без цели хищения',
    parts: {
      '1': 'Основной состав'
    }
  },
  '212': {
    title: 'Самовольное занятие земельного участка (ст. 212 УК КР)',
    description: 'Самовольное занятие чужого земельного участка',
    parts: {
      '1': 'Основной состав'
    }
  },
  '216': {
    title: 'Причинение имущественного ущерба (ст. 216 УК КР)',
    description: 'Причинение имущественного ущерба путём обмана или злоупотребления доверием без признаков хищения',
    parts: {
      '1': 'Основной состав'
    }
  }
};

