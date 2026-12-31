import { splitCopy } from "../najem-split/split-copy";

type Locale = keyof typeof splitCopy;
type SharedCopy = (typeof splitCopy)[Locale];
type ContextualLink = { href: string; label: string };
type SoloCopy = Pick<SharedCopy, "hero" | "services" | "support" | "standalone" | "faqHeading"> & {
  payment: SharedCopy["payment"] & { splitLink: ContextualLink };
  discount: SharedCopy["discount"] & { splitLink: ContextualLink };
  faq: (SharedCopy["faq"][number] & { link?: ContextualLink })[];
  contact: Omit<SharedCopy["contact"], "pilot">;
};

export const soloCopy: Record<Locale, SoloCopy> = {
  pl: {
    hero: {
      ...splitCopy.pl.hero,
      eyebrow: "Dla właścicieli mieszkań w Warszawie",
      h1: ["Najem Solo", "Prowizja w jednej płatności"],
      lead: "Organizujemy wynajem Twojego mieszkania od ustalenia stawki po przekazanie kluczy. Prowizję płacisz jednorazowo po skutecznym wynajęciu mieszkania.",
      emphasis: "Pełne pośrednictwo. Jedna prowizja. Jedna płatność.",
      primary: "Porozmawiajmy o wynajmie mieszkania",
      secondary: "Oblicz swoją prowizję",
      commission: "100% jednomiesięcznego bazowego czynszu najmu. VAT w cenie.",
    },
    payment: {
      ...splitCopy.pl.payment,
      heading: "Jak i kiedy płacisz prowizję?",
      summary: [
        "Standardowa prowizja wynosi 100% jednomiesięcznego bazowego czynszu najmu, z VAT. Opłaty administracyjne, media i pozostałe koszty dodatkowe są wyłączone. Prowizję płaci wyłącznie właściciel; najemca płaci 0 zł prowizji.",
        "Obowiązek zapłaty wynagrodzenia za skuteczne pośrednictwo powstaje po zawarciu umowy najmu na uzgodnionych warunkach i faktycznym przekazaniu mieszkania najemcy. Przy pierwszej współpracy pełną prowizję Najem Solo należy zapłacić w ciągu 7 dni od przekazania mieszkania. W modelu Najem Split pierwszą ratę płacisz w tym samym terminie.",
        "Dopóki nie zostaną spełnione oba warunki skutecznego wynajmu, prowizja za skuteczne pośrednictwo nie powstaje. Oddzielnie mogą być rozliczane wcześniej uzgodnione koszty dodatkowe oraz świadczenia podlegające rozliczeniu zgodnie z prawem."
      ],
      detailsLabel: "Szczegóły rozliczeń",
      details: [
        "Przy zmiennym czynszu podstawę prowizji obliczamy według średniej określonej w umowie. Warunki i terminy rozliczenia kolejnych zleceń określa odrębna umowa. W modelu Split obowiązują zasady dotyczące kolejnych harmonogramów opisane na stronie Najem Split.",
        "Wcześniej powstałe zobowiązania pozostają w mocy. Przy opóźnieniach mogą być naliczane odsetki ustawowe za opóźnienie."
      ],
      exclusiveDetails: [
        ...splitCopy.pl.payment.exclusiveDetails.slice(0, -1),
        "Wcześniej powstałe zobowiązania pozostają w mocy. Po zakończeniu współpracy umowa przewiduje 60-dniowy okres dotyczący kandydatów obsługiwanych wcześniej przez agencję. Szczegółowe warunki określa umowa.",
      ],
      splitLink: {
        "href": "/pl/najem-split",
        "label": "Poznaj zasady Najem Split"
      },
    },
    discount: {
      "heading": "Rabat przy ponownym wynajmie",
      "intro": "Najemca wyprowadził się wcześniej? Przy ponownym wynajmie tego samego mieszkania możesz otrzymać do 100% rabatu na nową prowizję, zgodnie z warunkami umowy.",
      "conditions": [
        "Jednorazowo opłaconą prowizję Solo dzielimy umownie na 12 miesięcznych części wyłącznie na potrzeby obliczenia rabatu. Po pełnej zapłacie tej prowizji nie pozostają żadne raty do spłaty.",
        "Rabat obliczamy w dniu faktycznego przekazania mieszkania nowemu najemcy, a nie w dniu wyprowadzki poprzedniego najemcy ani podpisania nowej umowy. Okres rozliczeniowy biegnie podczas wyprowadzki, pustostanu, poszukiwania nowego najemcy i przygotowywania nowej umowy.",
        "Wcześniejsze zakończenie najmu nie anuluje istniejących zobowiązań ani nie wstrzymuje obowiązujących harmonogramów płatności. Rabat obniża wyłącznie nową prowizję; opłacona wcześniej prowizja nie jest zwracana z powodu wcześniejszej wyprowadzki. Rabat nie zmienia czynszu najmu.",
        "Warunki: ponowny wynajem tego samego mieszkania, odrębna umowa pośrednictwa, spełnienie jej warunków i brak zaległych zobowiązań wobec agencji w dniu faktycznego przekazania nowemu najemcy.",
        "Kalkulator pokazuje uproszczony przykład jednego wcześniejszego harmonogramu przy tej samej bazowej stawce."
      ],
      "detailsLabel": "Wcześniejsza spłata i kolejne okresy rozliczeniowe",
      "details": [
        "Rabat jest dostępny w obu modelach płatności. W Solo 12 części służy wyłącznie do obliczeń; w Split podstawą są rzeczywiste harmonogramy rat.",
        "Uwzględniamy przyszłe części wszystkich mających zastosowanie wcześniejszych harmonogramów dla tego mieszkania, również raty opłacone przed terminem oraz części wykorzystane wcześniej do ustalenia rabatu, jeśli według pierwotnych harmonogramów nadal są przyszłe.",
        "Gdy wyliczony rabat jest co najmniej równy nowej prowizji, nowa prowizja wynosi 0 zł. Niewykorzystany rabat nie jest wypłacany ani przenoszony jako odrębne saldo. Przyjęcie kolejnego zlecenia wymaga uzgodnienia z agencją i spełnienia warunków umowy.",
        "Przy kolejnym zleceniu na zasadach Najem Split mające zastosowanie harmonogramy płatności nie nakładają się. Wcześniejsza spłata nie przyspiesza terminów kolejnych rat. Zasady kolejnych harmonogramów i szczególne terminy określone dla Split opisano na stronie Najem Split. Warunki i termin rozliczenia kolejnego zlecenia Solo określa odrębna umowa."
      ],
      "splitLink": {
        "href": "/pl/najem-split#rabat",
        "label": "Poznaj zasady Najem Split"
      }
    },
    services: splitCopy.pl.services,
    support: splitCopy.pl.support,
    standalone: splitCopy.pl.standalone,
    faqHeading: "Najczęstsze pytania",
    faq: [
      {
        "question": "Czym jest Najem Solo i czym różni się od Najem Split?",
        "answer": [
          "To dwa sposoby rozliczenia tej samej usługi pośrednictwa. W Solo prowizję płacisz jednorazowo, w Split w 12 miesięcznych ratach bez odsetek za wybór tego modelu. Łączna standardowa prowizja, zakres usług, wsparcie i zasady rabatu przy ponownym wynajmie są takie same. Po pełnej zapłacie prowizji Solo nie pozostaje harmonogram jej miesięcznych rat."
        ]
      },
      {
        "question": "Ile wynosi prowizja i kto ją płaci?",
        "answer": [
          "Standardowa prowizja to 100% jednomiesięcznego bazowego czynszu najmu, z VAT. Opłaty administracyjne, media i inne opłaty dodatkowe są wyłączone. Przy zmiennym czynszu podstawę obliczamy według średniej określonej w umowie. Prowizję płaci wyłącznie właściciel; najemca płaci 0 zł prowizji agencyjnej."
        ]
      },
      {
        "question": "Kiedy płacę prowizję i co, jeśli mieszkanie nie zostanie wynajęte?",
        "answer": [
          "Obowiązek zapłaty wynagrodzenia za skuteczne pośrednictwo powstaje po zawarciu umowy najmu na uzgodnionych warunkach i faktycznym przekazaniu mieszkania najemcy. Przy pierwszej współpracy pełna prowizja Solo jest płatna w ciągu 7 dni od przekazania. Dopóki nie zostaną spełnione oba warunki skutecznego wynajmu, prowizja za skuteczne pośrednictwo nie powstaje. Oddzielnie mogą być rozliczane wcześniej uzgodnione koszty dodatkowe oraz świadczenia podlegające rozliczeniu zgodnie z prawem."
        ]
      },
      {
        "question": "Jak rozliczane są kolejne zlecenia?",
        "answer": [
          "Sposób płatności i terminy ustalamy w odrębnej umowie pośrednictwa. Wcześniejsze zobowiązania pozostają w mocy. Jeżeli przy kolejnym zleceniu wybierasz Najem Split, jego zasady dotyczące kolejnych harmonogramów opisujemy na stronie Najem Split. Nie zakładamy automatycznie tego samego terminu płatności dla wszystkich kolejnych zleceń."
        ],
        "link": {
          "href": "/pl/najem-split",
          "label": "Poznaj zasady Najem Split"
        }
      },
      {
        "question": "Co się stanie, jeśli najemca wyprowadzi się wcześniej?",
        "answer": [
          "Wcześniejsze zakończenie najmu nie anuluje poprzedniej prowizji ani nie wstrzymuje obowiązującego harmonogramu płatności. Zapłacona prowizja nie jest zwracana z powodu wcześniejszej wyprowadzki. Przy ponownym wynajmie tego samego mieszkania możesz otrzymać rabat na nową prowizję zgodnie z umową."
        ]
      },
      {
        "question": "Jak obliczany jest rabat w Najem Solo, skoro prowizja została zapłacona w całości?",
        "answer": [
          "Jednorazowo opłaconą prowizję dzielimy umownie na 12 miesięcznych części wyłącznie do obliczenia rabatu. Nie są to raty ani kwoty pozostające do zapłaty. Przy ponownym wynajmie sumujemy przyszłe części mających zastosowanie wcześniejszych harmonogramów według stanu na dzień faktycznego przekazania mieszkania nowemu najemcy. Rabat obniża wyłącznie nową prowizję."
        ]
      },
      {
        "question": "Czy wyprowadzka lub czas poszukiwania nowego najemcy wpływa na rabat?",
        "answer": [
          "Decyduje faktyczne przekazanie mieszkania nowemu najemcy, również gdy podpisano umowę wcześniej. Okres rozliczeniowy biegnie podczas wyprowadzki, pustostanu, poszukiwania i przygotowania nowej umowy. Sama data wyprowadzki poprzedniego najemcy nie ustala ostatecznej kwoty rabatu."
        ]
      },
      {
        "question": "Czy rabat może wynieść 100% i co dzieje się z niewykorzystaną częścią?",
        "answer": [
          "Tak, na warunkach umowy: to samo mieszkanie, odrębna umowa pośrednictwa, spełnienie jej warunków oraz brak zaległych zobowiązań wobec agencji w dniu faktycznego przekazania nowemu najemcy. Gdy wyliczony rabat jest równy nowej prowizji lub ją przewyższa, nowa prowizja wynosi 0 zł. Niewykorzystany rabat nie jest wypłacany ani przenoszony jako odrębne saldo. Wcześniejsza prowizja opłacona jednorazowo nie podlega zwrotowi z powodu wcześniejszej wyprowadzki; pozostałe zobowiązania pozostają w mocy."
        ]
      },
      {
        "question": "Co jeśli zmieni się czynsz lub mieszkanie będzie wynajmowane ponownie kilka razy?",
        "answer": [
          "Nową podstawę prowizji i zastosowanie rabatu określa odrębna umowa. Uwzględniamy wszystkie mające zastosowanie wcześniejsze harmonogramy dla tego mieszkania, także części wcześniej uwzględnione w rabacie oraz raty opłacone przed terminem, jeżeli ich pierwotne terminy nadal przypadają w przyszłości. Wcześniejsza spłata nie przyspiesza kolejnego harmonogramu. Kalkulator pokazuje uproszczony przykład jednego wcześniejszego harmonogramu przy tej samej bazowej stawce."
        ]
      },
      {
        "question": "Co obejmuje pośrednictwo i kto wybiera najemcę?",
        "answer": [
          "Ocenę stawki, przygotowanie i promocję oferty, zdjęcia, wideo, rzut 2D, obsługę zapytań i prezentacje, wstępny dobór i pomoc w weryfikacji kandydatów, koordynację uzgodnień, projekt indywidualnej umowy i udokumentowane przekazanie mieszkania. Właściciel zatwierdza cenę, warunki umowy i podejmuje ostateczną decyzję o najemcy. Nie gwarantujemy wynajęcia w określonym terminie ani przyszłego wykonywania zobowiązań przez najemcę."
        ]
      },
      {
        "question": "Czy przygotowujecie indywidualną umowę i pomagacie przy najmie okazjonalnym?",
        "answer": [
          "Tak. Indywidualny projekt umowy jest w cenie pośrednictwa. Pomagamy ustalić warunki najmu, płatności, kaucję, rozliczenia i zasady korzystania z mieszkania. W odpowiednich przypadkach pomagamy przy najmie okazjonalnym, dokumentach i koordynacji czynności notarialnych. Koszty notariusza i pozostałych usług zewnętrznych uzgadniamy osobno."
        ]
      },
      {
        "question": "Jakie wsparcie i dostęp do Strefy Najmu otrzymuję?",
        "answer": [
          "Przez 14 dni po faktycznym przekazaniu mieszkania zapewniamy doraźne wsparcie w pilnych sprawach związanych z przekazaniem, rozpoczęciem najmu i przygotowaną dokumentacją. Właściciele, którzy wynajęli mieszkanie przez naszą agencję, otrzymują bezpłatny dostęp do Strefy Najmu."
        ]
      },
      {
        "question": "Czy Solo obejmuje stałe zarządzanie najmem?",
        "answer": [
          "Nie. Asystent Najmu jest odrębną, opcjonalną usługą z miesięcznym abonamentem w wysokości 5% miesięcznego bazowego czynszu najmu. Cena abonamentu zawiera VAT. Obejmuje kontakt z najemcą, monitorowanie płatności, koordynację drobnych napraw i przypomnienia o umowie. Koszty napraw i usług zewnętrznych uzgadniamy osobno. Nie jest to kompleksowe zarządzanie ani całodobowy serwis awaryjny."
        ]
      },
      {
        "question": "Jakie koszty mogą wystąpić dodatkowo?",
        "answer": [
          "Asystent Najmu, spacer 3D od 500 zł z VAT, świadectwo charakterystyki energetycznej oraz sprzątanie są odrębnie płatne. Dodatkową zewnętrzną weryfikację, płatne promocje, tłumaczenia, usługi notarialne, ubezpieczenie w razie potrzeby, specjalistyczną dokumentację i inne koszty zewnętrzne uzgadniamy wcześniej. Przy opóźnieniach mogą być naliczane odsetki ustawowe za opóźnienie."
        ]
      },
      {
        "question": "Czy współpraca jest na wyłączność i czy mogę ją zakończyć wcześniej?",
        "answer": [
          "Początkowy okres wyłączności wynosi 30 dni kalendarzowych. Następnie umowa automatycznie trwa na tych samych warunkach na czas nieoznaczony, chyba że została zakończona wcześniej. Każda strona może ją zakończyć w dowolnym momencie, także w pierwszych 30 dniach, bez okresu wypowiedzenia. Przed samodzielnym ogłoszeniem lub rozpoczęciem współpracy z inną agencją należy zakończyć wyłączność. Wcześniej powstałe zobowiązania i ustawowe prawa klienta pozostają w mocy. Po zakończeniu współpracy umowa przewiduje także 60-dniowy okres dotyczący kandydatów obsługiwanych wcześniej przez agencję; szczegółowe warunki określa umowa."
        ]
      },
      {
        "question": "Czy mogę wynająć mieszkanie, mieszkając poza Warszawą lub za granicą?",
        "answer": [
          "Tak, jeśli mieszkanie znajduje się w Warszawie. Dostęp do mieszkania, przekazanie kluczy, dokumenty i niezbędne formalności uzgadniamy indywidualnie. Obsługujemy klientów po polsku, rosyjsku, ukraińsku i angielsku."
        ]
      },
      {
        "question": "Co dzieje się po zakończeniu umowy najmu?",
        "answer": [
          "Przedłużenie umowy z obecnym najemcą to odrębna usługa na indywidualnie uzgodnionych warunkach. Poszukiwanie i wprowadzenie nowego najemcy jest innym zleceniem pośrednictwa; możliwość rabatu zależy od warunków umowy."
        ]
      }
    ],
    contact: {
      "heading": "Porozmawiajmy o wynajmie Twojego mieszkania",
      "text": "Opowiedz nam o mieszkaniu w Warszawie, jego lokalizacji i planowanym terminie wynajmu. Omówimy warunki współpracy i jednorazowe rozliczenie prowizji. Jeżeli mieszkasz poza Warszawą lub za granicą, indywidualnie uzgodnimy dostęp do mieszkania, przekazanie kluczy, dokumenty i niezbędne formalności.",
      "languages": "Obsługujemy klientów w języku polskim, rosyjskim, ukraińskim i angielskim.",
      "cta": "Wyślij zgłoszenie dotyczące Najem Solo",
      "note": "W wiadomości napisz „Najem Solo”."
    },
  },
  ru: {
    hero: {
      ...splitCopy.ru.hero,
      eyebrow: "Для собственников квартир в Варшаве",
      h1: ["Тариф Solo", "Комиссия одним платежом"],
      lead: "Мы организуем сдачу вашей квартиры от оценки арендной ставки до передачи ключей. Вы оплачиваете комиссию один раз после успешной сдачи.",
      emphasis: "Полный объём посреднических услуг. Одна комиссия. Один платёж.",
      primary: "Обсудить сдачу квартиры",
      secondary: "Рассчитать комиссию",
      commission: "100% базовой арендной платы за месяц. НДС включён.",
    },
    payment: {
      ...splitCopy.ru.payment,
      exclusiveHeading: "Прозрачные условия сотрудничества",
      heading: "Когда и как оплачивается комиссия?",
      summary: [
        "Стандартная комиссия составляет 100% базовой арендной платы за один месяц, включая НДС. Административные, коммунальные и другие дополнительные платежи в расчёт не входят. Комиссию оплачивает исключительно собственник; для арендатора комиссия составляет 0 zł.",
        "Обязанность оплатить успешное посредничество возникает после заключения договора аренды на согласованных условиях и фактической передачи квартиры арендатору. При первом сотрудничестве полную комиссию Solo необходимо оплатить в течение 7 дней после передачи квартиры. При выборе Split первый платёж вносится в тот же срок.",
        "Пока не выполнены оба условия успешной сдачи, вознаграждение за успешное посредничество не возникает. Отдельно могут оплачиваться заранее согласованные дополнительные расходы и услуги, подлежащие оплате согласно законодательству."
      ],
      detailsLabel: "Подробнее об оплате",
      details: [
        "При переменной арендной плате основой расчёта служит средняя величина, предусмотренная договором. Условия и сроки оплаты последующих поручений определяет отдельный договор. В тарифе Split действуют правила последующих графиков, описанные на его странице.",
        "Ранее возникшие обязательства сохраняются. При просрочке могут начисляться предусмотренные законом проценты за просрочку."
      ],
      exclusiveDetails: [
        ...splitCopy.ru.payment.exclusiveDetails.slice(0, -1),
        "Ранее возникшие обязательства сохраняются. После окончания сотрудничества договор предусматривает 60-дневный период в отношении кандидатов, с которыми ранее работало агентство. Подробные условия определяет договор.",
      ],
      splitLink: {
        "href": "/ru/najem-split",
        "label": "Подробнее об условиях тарифа Split"
      },
    },
    discount: {
      "heading": "Скидка при повторной сдаче квартиры",
      "intro": "Арендатор съехал раньше срока? При повторной сдаче той же квартиры вы можете получить скидку до 100% на новую комиссию согласно условиям договора.",
      "conditions": [
        "Единовременно оплаченную комиссию Solo условно делим на 12 месячных частей исключительно для расчёта скидки. После полной оплаты этой комиссии дополнительных платежей по ней не остаётся.",
        "Скидка рассчитывается на дату фактической передачи квартиры новому арендатору, а не на дату выезда прежнего арендатора или подписания нового договора. Расчётный период продолжается во время выезда, простоя, поиска нового арендатора и подготовки нового договора.",
        "Досрочное прекращение аренды не отменяет прежние обязательства и не приостанавливает действующие графики платежей. Скидка уменьшает только новую комиссию; ранее оплаченная комиссия из-за досрочного выезда не возвращается. Скидка не меняет арендную плату.",
        "Условия: повторная сдача той же квартиры, отдельный договор с агентством, соблюдение его условий и отсутствие просроченных обязательств перед агентством на дату фактической передачи новому арендатору.",
        "Калькулятор показывает упрощённый пример одного предыдущего графика при той же базовой арендной плате."
      ],
      "detailsLabel": "Досрочная оплата и последующие расчётные периоды",
      "details": [
        "Скидка доступна в обоих тарифах. В Solo 12 частей служат только для расчёта; в Split основой являются действительные графики платежей.",
        "Учитываются будущие части всех применимых предыдущих графиков для этой квартиры, включая платежи, внесённые заранее, и части, учтённые в предыдущей скидке, если их сроки по первоначальным графикам ещё не наступили.",
        "Когда рассчитанная скидка равна новой комиссии или превышает её, новая комиссия составляет 0 zł. Неиспользованная скидка не выплачивается и не переносится как отдельный остаток. Принятие нового поручения требует согласования с агентством и соблюдения условий договора.",
        "При последующем поручении на условиях Split применимые графики платежей не пересекаются. Досрочная оплата не ускоряет сроки следующих платежей. Правила последующих графиков и специальные сроки для Split описаны на его странице. Условия и сроки оплаты нового поручения Solo определяет отдельный договор."
      ],
      "splitLink": {
        "href": "/ru/najem-split#rabat",
        "label": "Подробнее об условиях тарифа Split"
      }
    },
    services: splitCopy.ru.services,
    support: splitCopy.ru.support,
    standalone: splitCopy.ru.standalone,
    faqHeading: "Частые вопросы",
    faq: [
      {
        "question": "Что такое Solo и чем тариф отличается от Split?",
        "answer": [
          "Это два способа оплаты одной услуги посредничества. В Solo комиссия оплачивается одним платежом, в Split — 12 ежемесячными платежами без процентов за выбор этого тарифа. Общая стандартная комиссия, объём услуг, поддержка и условия скидки при повторной сдаче одинаковы. После полной оплаты комиссии Solo график её ежемесячных платежей отсутствует."
        ]
      },
      {
        "question": "Как рассчитывается комиссия и кто её оплачивает?",
        "answer": [
          "Стандартная комиссия составляет 100% базовой арендной платы за один месяц, включая НДС. Административные, коммунальные и другие дополнительные платежи в расчёт не входят. При переменной арендной плате используется средняя величина, указанная в договоре. Комиссию оплачивает только собственник; для арендатора комиссия агентства составляет 0 zł."
        ]
      },
      {
        "question": "Когда нужно оплатить комиссию и что, если квартира не будет сдана?",
        "answer": [
          "Обязанность оплатить успешное посредничество возникает после заключения договора аренды на согласованных условиях и фактической передачи квартиры арендатору. При первом сотрудничестве полная комиссия Solo оплачивается в течение 7 дней после передачи. Пока не выполнены оба условия успешной сдачи, вознаграждение за успешное посредничество не возникает. Отдельно могут оплачиваться заранее согласованные дополнительные расходы и услуги, подлежащие оплате согласно законодательству."
        ]
      },
      {
        "question": "Как оплачиваются последующие поручения?",
        "answer": [
          "Способ оплаты и сроки согласовываются в отдельном договоре с агентством. Ранее возникшие обязательства сохраняются. Если при новом поручении вы выбираете Split, правила последующих графиков оплаты описаны на странице этого тарифа. Срок оплаты первого поручения не применяется автоматически ко всем последующим."
        ],
        "link": {
          "href": "/ru/najem-split",
          "label": "Подробнее об условиях тарифа Split"
        }
      },
      {
        "question": "Что произойдёт, если арендатор съедет раньше срока?",
        "answer": [
          "Досрочное прекращение аренды не отменяет предыдущую комиссию и не приостанавливает действующий график платежей. Ранее оплаченная комиссия из-за досрочного выезда не возвращается. При повторной сдаче той же квартиры возможна скидка на новую комиссию на условиях договора."
        ]
      },
      {
        "question": "Как рассчитывается скидка в Solo, если комиссия уже оплачена полностью?",
        "answer": [
          "Единовременно оплаченную комиссию условно делим на 12 месячных частей исключительно для расчёта скидки. Это не платежи и не суммы, которые осталось оплатить. При повторной сдаче суммируем будущие части применимых предыдущих графиков на дату фактической передачи квартиры новому арендатору. Скидка уменьшает только новую комиссию."
        ]
      },
      {
        "question": "Влияют ли выезд и время поиска нового арендатора на скидку?",
        "answer": [
          "Решающее значение имеет фактическая передача квартиры новому арендатору, даже если договор аренды подписан раньше. Расчётный период продолжается во время выезда, простоя, поиска и подготовки нового договора. Дата выезда прежнего арендатора сама по себе не определяет окончательную сумму скидки."
        ]
      },
      {
        "question": "Может ли скидка составить 100% и что происходит с неиспользованной частью?",
        "answer": [
          "Да, на условиях договора: та же квартира, отдельный договор с агентством, соблюдение его условий и отсутствие просроченных обязательств перед агентством на дату фактической передачи новому арендатору. Если рассчитанная скидка равна новой комиссии или выше неё, новая комиссия составляет 0 zł. Неиспользованная скидка не выплачивается и не переносится как отдельный остаток. Ранее оплаченная комиссия из-за досрочного выезда не возвращается; действующие обязательства сохраняются."
        ]
      },
      {
        "question": "Что, если ставка аренды изменится или квартира будет сдаваться повторно несколько раз?",
        "answer": [
          "Основу новой комиссии и применение скидки определяет отдельный договор. Учитываются применимые предыдущие графики для этой квартиры, включая части, учтённые в прежних скидках, и платежи, внесённые заранее, если их первоначальные сроки оплаты ещё не наступили. Досрочная оплата не ускоряет следующий график. Калькулятор показывает упрощённый пример одного предыдущего графика при той же базовой арендной плате."
        ]
      },
      {
        "question": "Что входит в услугу и кто выбирает арендатора?",
        "answer": [
          "Оценка арендной ставки, подготовка и продвижение объявления, фото, видео, планировка 2D, общение с кандидатами и показы, предварительный отбор и помощь в проверке, координация согласования условий, проект индивидуального договора и документированная передача квартиры. Собственник утверждает ставку, условия договора и окончательно выбирает арендатора. Мы не гарантируем сдачу в определённый срок или последующее исполнение обязательств арендатором."
        ]
      },
      {
        "question": "Готовите ли вы индивидуальный договор и помогаете ли с оформлением najem okazjonalny?",
        "answer": [
          "Да. Индивидуальный проект договора входит в стоимость посредничества. Помогаем согласовать условия аренды, платежей, залога, расчётов и пользования квартирой. В подходящих случаях помогаем при найме особого типа (najem okazjonalny), с документами и координацией нотариальных действий. Расходы нотариуса и других внешних услуг согласовываются отдельно."
        ]
      },
      {
        "question": "Какая поддержка предоставляется после передачи квартиры и доступен ли личный кабинет?",
        "answer": [
          "В течение 14 дней после фактической передачи квартиры предоставляем оперативную помощь в срочных вопросах передачи, начала аренды и подготовленной документации. Собственники, сдавшие квартиру через агентство, получают бесплатный доступ к личному кабинету."
        ]
      },
      {
        "question": "Включено ли в Solo постоянное управление квартирой?",
        "answer": [
          "Нет. Сопровождение аренды — отдельная добровольная ежемесячная подписка стоимостью 5% месячной базовой арендной платы. НДС включён в стоимость подписки. Услуга включает общение с арендатором, мониторинг платежей, координацию мелкого ремонта и напоминания о сроках договора. Расходы на ремонт и внешние услуги согласовываются отдельно. Это не комплексное управление и не круглосуточная аварийная служба."
        ]
      },
      {
        "question": "Какие дополнительные расходы возможны?",
        "answer": [
          "Сопровождение аренды, виртуальный 3D-тур от 500 zł с НДС, сертификат энергоэффективности и уборка оплачиваются отдельно. Дополнительную внешнюю проверку, платное продвижение, переводы, нотариальные услуги, страхование при необходимости, специальную документацию и другие внешние расходы согласовываем заранее. При просрочке могут начисляться предусмотренные законом проценты за просрочку."
        ]
      },
      {
        "question": "Предусмотрено ли эксклюзивное сотрудничество и можно ли прекратить его раньше срока?",
        "answer": [
          "Первоначальный срок составляет 30 календарных дней. Затем договор автоматически продлевается на неопределённый срок на тех же условиях, если не был расторгнут ранее. Каждая сторона может прекратить сотрудничество в любой момент, включая первые 30 дней, без предварительного уведомления. Перед самостоятельной публикацией или работой с другим агентством необходимо прекратить эксклюзивное сотрудничество. Ранее возникшие обязательства и предусмотренные законом права клиента сохраняются. После окончания сотрудничества договор также предусматривает 60-дневный период в отношении кандидатов, с которыми ранее работало агентство; подробные условия устанавливаются договором."
        ]
      },
      {
        "question": "Могу ли я сдать квартиру, если живу за пределами Варшавы или за границей?",
        "answer": [
          "Да, если квартира находится в Варшаве. Доступ к квартире, передачу ключей, документы и необходимые формальности согласовываем индивидуально. Общаемся на польском, русском, украинском и английском языках."
        ]
      },
      {
        "question": "Что происходит после окончания договора аренды?",
        "answer": [
          "Продление с нынешним арендатором — отдельная услуга на индивидуально согласованных условиях. Поиск и заселение нового арендатора — другое поручение на посредничество; возможность скидки зависит от условий договора."
        ]
      }
    ],
    contact: {
      "heading": "Обсудим сдачу вашей квартиры",
      "text": "Расскажите о квартире в Варшаве, её расположении и планируемом сроке сдачи. Обсудим условия сотрудничества и единовременную оплату комиссии. Если вы живёте за пределами Варшавы или за границей, индивидуально согласуем доступ к квартире, передачу ключей, документы и необходимые формальности.",
      "languages": "Общаемся на польском, русском, украинском и английском языках.",
      "cta": "Отправить заявку по тарифу Solo",
      "note": "В сообщении укажите «Тариф Solo»."
    },
  },
  en: {
    hero: {
      ...splitCopy.en.hero,
      eyebrow: "For Apartment Owners in Warsaw",
      h1: ["Solo Plan", "One-Off Brokerage Commission"],
      lead: "We organise the letting of your apartment, from assessing the rent to handing over the keys. You pay the commission once, after the apartment has been successfully let.",
      emphasis: "Full brokerage service. One commission. One payment.",
      primary: "Discuss Letting Your Apartment",
      secondary: "Calculate Your Commission",
      commission: "100% of one month's base rent. VAT included.",
    },
    payment: {
      ...splitCopy.en.payment,
      heading: "How and When Do You Pay the Commission?",
      summary: [
        "The standard commission equals 100% of one month's base rent, including VAT. Administrative charges, utilities and other additional costs are excluded. Only the landlord pays the commission; the tenant pays no agency commission.",
        "Payment for successful brokerage becomes due once the tenancy agreement has been concluded on the agreed terms and the apartment actually handed over to the tenant. For the initial engagement, the full Solo commission is payable within 7 days of actual handover. Under Split, the first instalment is payable within the same period.",
        "Until both successful letting conditions are met, no successful brokerage commission is due. Previously agreed additional expenses and services payable under applicable law may be charged separately."
      ],
      detailsLabel: "Payment Details",
      details: [
        "If the base rent varies, we use the average specified in the agreement. Payment terms and dates for subsequent engagements are agreed in a separate brokerage agreement. Under Split, subsequent schedule terms are described on the Split Plan page.",
        "Previously incurred obligations remain in force. Statutory late-payment interest may apply to overdue payments."
      ],
      exclusiveDetails: [
        ...splitCopy.en.payment.exclusiveDetails.slice(0, -1),
        "Previously incurred obligations remain in force. After cooperation ends, the agreement provides for a 60-day period covering applicants the agency previously assisted. Detailed terms are set out in the agreement.",
      ],
      splitLink: {
        "href": "/en/najem-split",
        "label": "Explore Split Plan Payment Terms"
      },
    },
    discount: {
      "heading": "Reletting Discount",
      "intro": "Has your tenant moved out early? When reletting the same apartment, you may qualify for a discount of up to 100% on the new commission under the agreement.",
      "conditions": [
        "We divide the one-off Solo commission into 12 notional monthly portions solely to calculate the discount. Once this commission has been paid in full, no instalments remain payable on it.",
        "The discount is calculated on the actual handover date to the new tenant, not the previous tenant's departure date or the date the new agreement is signed. The accounting period continues through departure, vacancy, the tenant search and preparation of the new agreement.",
        "Early termination of a tenancy does not cancel previous obligations or suspend applicable payment schedules. The discount reduces only the new commission; commission already paid is not refunded because of early departure. The discount does not change the rent.",
        "Conditions: reletting the same apartment, a separate brokerage agreement, satisfaction of its conditions and no overdue obligations to the agency on the actual new handover date.",
        "The calculator illustrates a simplified example of one earlier schedule at the same base rent."
      ],
      "detailsLabel": "Advance Payment and Subsequent Calculation Periods",
      "details": [
        "The discount is available under both payment plans. Under Solo, the 12 notional portions are only for discount calculations; under Split, the actual instalment schedules are used.",
        "We consider the future portions of all applicable earlier schedules for the same apartment, including instalments paid early and portions used for previous discounts if their original due dates are still in the future.",
        "If the calculated discount equals or exceeds the new commission, the new commission is PLN 0. Unused discount is neither paid out nor carried forward as a separate balance. Acceptance of a further instruction requires agreement with the agency and fulfilment of applicable conditions.",
        "With a subsequent Split engagement, applicable payment schedules do not overlap. Early repayment does not bring forward the subsequent due dates. The Split Plan page explains the applicable subsequent schedule and special payment timing rules. The terms and payment deadline for a new Solo engagement are agreed in a separate brokerage agreement."
      ],
      "splitLink": {
        "href": "/en/najem-split#rabat",
        "label": "Explore Split Plan Payment Terms"
      }
    },
    services: splitCopy.en.services,
    support: splitCopy.en.support,
    standalone: splitCopy.en.standalone,
    faqHeading: "Frequently Asked Questions",
    faq: [
      {
        "question": "What is the Solo Plan and how does it differ from Split?",
        "answer": [
          "These are two ways to pay for the same brokerage service. Solo is paid in one payment; Split is paid in 12 monthly instalments without interest for choosing this plan. Both have the same total standard commission, service scope, support and reletting discount terms. Once the Solo commission has been paid in full, there is no remaining monthly instalment schedule for it."
        ]
      },
      {
        "question": "How is the total commission calculated and who pays?",
        "answer": [
          "The standard commission equals 100% of one month's base rent, including VAT. Administrative charges, utilities and other additional costs are excluded. If the base rent varies, we use the average specified in the agreement. Only the landlord pays the agency commission; the tenant pays no agency commission."
        ]
      },
      {
        "question": "When do I pay the commission and what happens if my apartment is not let?",
        "answer": [
          "Payment for successful brokerage becomes due once the tenancy agreement has been concluded on the agreed terms and the apartment actually handed over to the tenant. For the initial engagement, the full Solo commission is payable within 7 days of handover. Until both successful letting conditions are met, no successful brokerage commission is due. Previously agreed additional expenses and services payable under applicable law may be charged separately."
        ]
      },
      {
        "question": "How are subsequent engagements paid?",
        "answer": [
          "The payment method and dates are agreed in a separate brokerage agreement. Previously incurred obligations remain in force. If you choose Split for the new engagement, the applicable subsequent schedule terms are described on the Split Plan page. The payment deadline for the first engagement does not automatically apply to every subsequent engagement."
        ],
        "link": {
          "href": "/en/najem-split",
          "label": "Explore Split Plan Payment Terms"
        }
      },
      {
        "question": "What happens if my tenant moves out early?",
        "answer": [
          "Early departure does not cancel the previous commission or suspend an applicable payment schedule. Commission already paid is not refunded because of early departure. You may qualify for a discount on the new commission when reletting the same apartment under the agreement."
        ]
      },
      {
        "question": "How is the Solo reletting discount calculated if I have already paid in full?",
        "answer": [
          "We divide the one-off commission into 12 notional monthly portions solely to calculate the discount. These are not instalments or amounts still payable. When reletting, we add the future portions of applicable earlier schedules as of the actual handover date to the new tenant. The discount reduces the new commission only."
        ]
      },
      {
        "question": "Does the previous tenant's departure or the time spent searching affect the discount?",
        "answer": [
          "The decisive date is actual handover to the new tenant, even if the tenancy agreement was signed earlier. The accounting period continues through departure, vacancy, tenant search and preparation of the new agreement. The previous tenant's departure date alone does not determine the final discount."
        ]
      },
      {
        "question": "Can the discount reach 100% and what happens to any unused amount?",
        "answer": [
          "Yes, subject to the agreement: the same apartment, a separate brokerage agreement, satisfaction of its conditions and no overdue obligations to the agency on the actual new handover date. If the calculated discount equals or exceeds the new commission, the new commission is PLN 0. Unused discount is neither paid out nor carried forward as a separate balance. The previous paid commission is not refunded because of early departure; applicable obligations remain in force."
        ]
      },
      {
        "question": "What if the rent changes or the apartment is relet several times?",
        "answer": [
          "The new commission base and application of the discount are governed by a separate agreement. All applicable earlier schedules for the same apartment are considered, including portions used for previous discounts and instalments paid early if their original due dates are still in the future. Early repayment does not bring forward a subsequent schedule. The calculator illustrates a simplified example of one earlier schedule at the same base rent."
        ]
      },
      {
        "question": "What is included in brokerage and who chooses the tenant?",
        "answer": [
          "Rental assessment, listing preparation and promotion, photography, video, a 2D floor plan, handling enquiries and viewings, preliminary applicant selection and screening assistance, coordination of negotiations, a tailored rental agreement and documented handover. The landlord approves the rent and tenancy conditions and makes the final tenant selection. We do not guarantee letting within a particular time or future performance of the tenant's obligations."
        ]
      },
      {
        "question": "Do you prepare a tailored agreement and assist with najem okazjonalny?",
        "answer": [
          "Yes. Drafting a tailored rental agreement is included. We help agree tenancy terms, payment arrangements, deposit, utility arrangements and use of the apartment. Where appropriate, we assist with an occasional tenancy agreement (najem okazjonalny), documentation and notarial coordination. Notarial and other external service costs are agreed separately."
        ]
      },
      {
        "question": "What support and Rental Portal access are included?",
        "answer": [
          "For 14 days following actual handover, we provide practical assistance with urgent matters relating to handover, the start of the tenancy and the prepared documentation. Owners who let through our agency receive free access to the Rental Portal."
        ]
      },
      {
        "question": "Does Solo include ongoing property management?",
        "answer": [
          "No. Rental Assistance is a separate optional monthly subscription at 5% of monthly base rent. VAT is included in the subscription fee. It covers tenant communication, payment monitoring, coordination of minor repairs and agreement reminders. Repair costs and external services are agreed separately. It is not comprehensive property management or a 24-hour emergency service."
        ]
      },
      {
        "question": "What additional costs may apply?",
        "answer": [
          "Rental Assistance, 3D virtual tours from PLN 500 including VAT, Energy Performance Certificates and cleaning are separately charged. Additional external screening, paid promotions, translations, notarial work, insurance where applicable, specialist documentation and other external costs are agreed in advance. Statutory late-payment interest may apply to overdue payments."
        ]
      },
      {
        "question": "Is the brokerage arrangement exclusive and can I end it early?",
        "answer": [
          "The initial exclusive period is 30 calendar days. Unless ended earlier, the agreement automatically continues on the same terms for an indefinite period. Either party may terminate at any time, including during the first 30 days, without notice. End exclusive cooperation before advertising independently or engaging another agency. Previously incurred obligations and statutory customer rights remain in force. After cooperation ends, the agreement also provides for a 60-day period covering applicants the agency previously assisted; detailed terms are set out in the agreement."
        ]
      },
      {
        "question": "Can I let my apartment if I live outside Warsaw or abroad?",
        "answer": [
          "Yes, if the apartment is in Warsaw. Property access, key handover, documentation and any necessary formalities are agreed individually. We communicate in Polish, Russian, Ukrainian and English."
        ]
      },
      {
        "question": "What happens when the tenancy agreement ends?",
        "answer": [
          "Renewal with the existing tenant is a separate service on individually agreed terms. Finding and handing over the apartment to a new tenant is a new brokerage engagement; any discount is subject to the agreement."
        ]
      }
    ],
    contact: {
      "heading": "Let’s Talk About Letting Your Apartment",
      "text": "Tell us about your apartment in Warsaw, its location and when you would like to let it. We will discuss the terms of cooperation and the one-off commission payment. If you live outside Warsaw or abroad, we will agree property access, key handover, documentation and any necessary formalities individually.",
      "languages": "We communicate in Polish, Russian, Ukrainian and English.",
      "cta": "Send an Enquiry About the Solo Plan",
      "note": "Mention the Solo Plan in your message."
    },
  },
};
