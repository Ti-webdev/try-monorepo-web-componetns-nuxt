// Импорт и инициализация веб-компонентов из shared/ui-components
import '@shared/ui-components/web-components'
import { registerComponents, registeredComponents } from '@shared/ui-components/web-components'

// Автоматически регистрируем все компоненты
registerComponents()

// Функция для получения информации о доступных компонентах
export function getAvailableComponents() {
  const components = {
    'ce-base-button': {
      name: 'BaseButton',
      description: 'Кнопка с различными вариантами и размерами',
      props: {
        variant: ['primary', 'secondary', 'danger'],
        size: ['sm', 'md', 'lg'],
        disabled: 'boolean'
      },
      events: ['click']
    }
  };

  // Добавляем все сгенерированные компоненты
  components['ce-input1'] = {
    name: 'Input1',
    description: 'Автоматически сгенерированный компонент Input1',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-card2'] = {
    name: 'Card2',
    description: 'Автоматически сгенерированный компонент Card2',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-modal3'] = {
    name: 'Modal3',
    description: 'Автоматически сгенерированный компонент Modal3',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-icon4'] = {
    name: 'Icon4',
    description: 'Автоматически сгенерированный компонент Icon4',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-badge5'] = {
    name: 'Badge5',
    description: 'Автоматически сгенерированный компонент Badge5',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-alert6'] = {
    name: 'Alert6',
    description: 'Автоматически сгенерированный компонент Alert6',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-avatar7'] = {
    name: 'Avatar7',
    description: 'Автоматически сгенерированный компонент Avatar7',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-checkbox8'] = {
    name: 'Checkbox8',
    description: 'Автоматически сгенерированный компонент Checkbox8',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-radio9'] = {
    name: 'Radio9',
    description: 'Автоматически сгенерированный компонент Radio9',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-switch10'] = {
    name: 'Switch10',
    description: 'Автоматически сгенерированный компонент Switch10',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-slider11'] = {
    name: 'Slider11',
    description: 'Автоматически сгенерированный компонент Slider11',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-progress12'] = {
    name: 'Progress12',
    description: 'Автоматически сгенерированный компонент Progress12',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-tooltip13'] = {
    name: 'Tooltip13',
    description: 'Автоматически сгенерированный компонент Tooltip13',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dropdown14'] = {
    name: 'Dropdown14',
    description: 'Автоматически сгенерированный компонент Dropdown14',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-list15'] = {
    name: 'List15',
    description: 'Автоматически сгенерированный компонент List15',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-table16'] = {
    name: 'Table16',
    description: 'Автоматически сгенерированный компонент Table16',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-tab17'] = {
    name: 'Tab17',
    description: 'Автоматически сгенерированный компонент Tab17',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-accordion18'] = {
    name: 'Accordion18',
    description: 'Автоматически сгенерированный компонент Accordion18',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-carousel19'] = {
    name: 'Carousel19',
    description: 'Автоматически сгенерированный компонент Carousel19',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-form20'] = {
    name: 'Form20',
    description: 'Автоматически сгенерированный компонент Form20',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-select21'] = {
    name: 'Select21',
    description: 'Автоматически сгенерированный компонент Select21',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-textarea22'] = {
    name: 'Textarea22',
    description: 'Автоматически сгенерированный компонент Textarea22',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-spinner23'] = {
    name: 'Spinner23',
    description: 'Автоматически сгенерированный компонент Spinner23',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-breadcrumb24'] = {
    name: 'Breadcrumb24',
    description: 'Автоматически сгенерированный компонент Breadcrumb24',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-pagination25'] = {
    name: 'Pagination25',
    description: 'Автоматически сгенерированный компонент Pagination25',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-navbar26'] = {
    name: 'Navbar26',
    description: 'Автоматически сгенерированный компонент Navbar26',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-sidebar27'] = {
    name: 'Sidebar27',
    description: 'Автоматически сгенерированный компонент Sidebar27',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-footer28'] = {
    name: 'Footer28',
    description: 'Автоматически сгенерированный компонент Footer28',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-header29'] = {
    name: 'Header29',
    description: 'Автоматически сгенерированный компонент Header29',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-menu30'] = {
    name: 'Menu30',
    description: 'Автоматически сгенерированный компонент Menu30',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-panel31'] = {
    name: 'Panel31',
    description: 'Автоматически сгенерированный компонент Panel31',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dialog32'] = {
    name: 'Dialog32',
    description: 'Автоматически сгенерированный компонент Dialog32',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-toast33'] = {
    name: 'Toast33',
    description: 'Автоматически сгенерированный компонент Toast33',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-notification34'] = {
    name: 'Notification34',
    description: 'Автоматически сгенерированный компонент Notification34',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-popover35'] = {
    name: 'Popover35',
    description: 'Автоматически сгенерированный компонент Popover35',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-calendar36'] = {
    name: 'Calendar36',
    description: 'Автоматически сгенерированный компонент Calendar36',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-date-picker37'] = {
    name: 'DatePicker37',
    description: 'Автоматически сгенерированный компонент DatePicker37',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-time-picker38'] = {
    name: 'TimePicker38',
    description: 'Автоматически сгенерированный компонент TimePicker38',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-color-picker39'] = {
    name: 'ColorPicker39',
    description: 'Автоматически сгенерированный компонент ColorPicker39',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-file-upload40'] = {
    name: 'FileUpload40',
    description: 'Автоматически сгенерированный компонент FileUpload40',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-rating41'] = {
    name: 'Rating41',
    description: 'Автоматически сгенерированный компонент Rating41',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-search42'] = {
    name: 'Search42',
    description: 'Автоматически сгенерированный компонент Search42',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-filter43'] = {
    name: 'Filter43',
    description: 'Автоматически сгенерированный компонент Filter43',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-stepper44'] = {
    name: 'Stepper44',
    description: 'Автоматически сгенерированный компонент Stepper44',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-timeline45'] = {
    name: 'Timeline45',
    description: 'Автоматически сгенерированный компонент Timeline45',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-chart46'] = {
    name: 'Chart46',
    description: 'Автоматически сгенерированный компонент Chart46',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-grid47'] = {
    name: 'Grid47',
    description: 'Автоматически сгенерированный компонент Grid47',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-layout48'] = {
    name: 'Layout48',
    description: 'Автоматически сгенерированный компонент Layout48',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-container49'] = {
    name: 'Container49',
    description: 'Автоматически сгенерированный компонент Container49',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-button50'] = {
    name: 'Button50',
    description: 'Автоматически сгенерированный компонент Button50',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-input51'] = {
    name: 'SecondaryInput51',
    description: 'Автоматически сгенерированный компонент SecondaryInput51',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-card52'] = {
    name: 'SecondaryCard52',
    description: 'Автоматически сгенерированный компонент SecondaryCard52',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-modal53'] = {
    name: 'SecondaryModal53',
    description: 'Автоматически сгенерированный компонент SecondaryModal53',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-icon54'] = {
    name: 'SecondaryIcon54',
    description: 'Автоматически сгенерированный компонент SecondaryIcon54',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-badge55'] = {
    name: 'SecondaryBadge55',
    description: 'Автоматически сгенерированный компонент SecondaryBadge55',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-alert56'] = {
    name: 'SecondaryAlert56',
    description: 'Автоматически сгенерированный компонент SecondaryAlert56',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-avatar57'] = {
    name: 'SecondaryAvatar57',
    description: 'Автоматически сгенерированный компонент SecondaryAvatar57',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-checkbox58'] = {
    name: 'SecondaryCheckbox58',
    description: 'Автоматически сгенерированный компонент SecondaryCheckbox58',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-radio59'] = {
    name: 'SecondaryRadio59',
    description: 'Автоматически сгенерированный компонент SecondaryRadio59',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-switch60'] = {
    name: 'SecondarySwitch60',
    description: 'Автоматически сгенерированный компонент SecondarySwitch60',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-slider61'] = {
    name: 'SecondarySlider61',
    description: 'Автоматически сгенерированный компонент SecondarySlider61',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-progress62'] = {
    name: 'SecondaryProgress62',
    description: 'Автоматически сгенерированный компонент SecondaryProgress62',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-tooltip63'] = {
    name: 'SecondaryTooltip63',
    description: 'Автоматически сгенерированный компонент SecondaryTooltip63',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-dropdown64'] = {
    name: 'SecondaryDropdown64',
    description: 'Автоматически сгенерированный компонент SecondaryDropdown64',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-list65'] = {
    name: 'SecondaryList65',
    description: 'Автоматически сгенерированный компонент SecondaryList65',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-table66'] = {
    name: 'SecondaryTable66',
    description: 'Автоматически сгенерированный компонент SecondaryTable66',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-tab67'] = {
    name: 'SecondaryTab67',
    description: 'Автоматически сгенерированный компонент SecondaryTab67',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-accordion68'] = {
    name: 'SecondaryAccordion68',
    description: 'Автоматически сгенерированный компонент SecondaryAccordion68',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-carousel69'] = {
    name: 'SecondaryCarousel69',
    description: 'Автоматически сгенерированный компонент SecondaryCarousel69',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-form70'] = {
    name: 'SecondaryForm70',
    description: 'Автоматически сгенерированный компонент SecondaryForm70',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-select71'] = {
    name: 'SecondarySelect71',
    description: 'Автоматически сгенерированный компонент SecondarySelect71',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-textarea72'] = {
    name: 'SecondaryTextarea72',
    description: 'Автоматически сгенерированный компонент SecondaryTextarea72',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-spinner73'] = {
    name: 'SecondarySpinner73',
    description: 'Автоматически сгенерированный компонент SecondarySpinner73',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-breadcrumb74'] = {
    name: 'SecondaryBreadcrumb74',
    description: 'Автоматически сгенерированный компонент SecondaryBreadcrumb74',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-pagination75'] = {
    name: 'SecondaryPagination75',
    description: 'Автоматически сгенерированный компонент SecondaryPagination75',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-navbar76'] = {
    name: 'SecondaryNavbar76',
    description: 'Автоматически сгенерированный компонент SecondaryNavbar76',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sidebar77'] = {
    name: 'SecondarySidebar77',
    description: 'Автоматически сгенерированный компонент SecondarySidebar77',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-footer78'] = {
    name: 'SecondaryFooter78',
    description: 'Автоматически сгенерированный компонент SecondaryFooter78',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-header79'] = {
    name: 'SecondaryHeader79',
    description: 'Автоматически сгенерированный компонент SecondaryHeader79',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-menu80'] = {
    name: 'SecondaryMenu80',
    description: 'Автоматически сгенерированный компонент SecondaryMenu80',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-panel81'] = {
    name: 'SecondaryPanel81',
    description: 'Автоматически сгенерированный компонент SecondaryPanel81',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-dialog82'] = {
    name: 'SecondaryDialog82',
    description: 'Автоматически сгенерированный компонент SecondaryDialog82',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-toast83'] = {
    name: 'SecondaryToast83',
    description: 'Автоматически сгенерированный компонент SecondaryToast83',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-notification84'] = {
    name: 'SecondaryNotification84',
    description: 'Автоматически сгенерированный компонент SecondaryNotification84',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-popover85'] = {
    name: 'SecondaryPopover85',
    description: 'Автоматически сгенерированный компонент SecondaryPopover85',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-calendar86'] = {
    name: 'SecondaryCalendar86',
    description: 'Автоматически сгенерированный компонент SecondaryCalendar86',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-date-picker87'] = {
    name: 'SecondaryDatePicker87',
    description: 'Автоматически сгенерированный компонент SecondaryDatePicker87',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-time-picker88'] = {
    name: 'SecondaryTimePicker88',
    description: 'Автоматически сгенерированный компонент SecondaryTimePicker88',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-color-picker89'] = {
    name: 'SecondaryColorPicker89',
    description: 'Автоматически сгенерированный компонент SecondaryColorPicker89',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-file-upload90'] = {
    name: 'SecondaryFileUpload90',
    description: 'Автоматически сгенерированный компонент SecondaryFileUpload90',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-rating91'] = {
    name: 'SecondaryRating91',
    description: 'Автоматически сгенерированный компонент SecondaryRating91',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-search92'] = {
    name: 'SecondarySearch92',
    description: 'Автоматически сгенерированный компонент SecondarySearch92',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-filter93'] = {
    name: 'SecondaryFilter93',
    description: 'Автоматически сгенерированный компонент SecondaryFilter93',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-stepper94'] = {
    name: 'SecondaryStepper94',
    description: 'Автоматически сгенерированный компонент SecondaryStepper94',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-timeline95'] = {
    name: 'SecondaryTimeline95',
    description: 'Автоматически сгенерированный компонент SecondaryTimeline95',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-chart96'] = {
    name: 'SecondaryChart96',
    description: 'Автоматически сгенерированный компонент SecondaryChart96',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-grid97'] = {
    name: 'SecondaryGrid97',
    description: 'Автоматически сгенерированный компонент SecondaryGrid97',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-layout98'] = {
    name: 'SecondaryLayout98',
    description: 'Автоматически сгенерированный компонент SecondaryLayout98',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-container99'] = {
    name: 'SecondaryContainer99',
    description: 'Автоматически сгенерированный компонент SecondaryContainer99',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-button100'] = {
    name: 'SuccessButton100',
    description: 'Автоматически сгенерированный компонент SuccessButton100',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-input101'] = {
    name: 'SuccessInput101',
    description: 'Автоматически сгенерированный компонент SuccessInput101',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-card102'] = {
    name: 'SuccessCard102',
    description: 'Автоматически сгенерированный компонент SuccessCard102',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-modal103'] = {
    name: 'SuccessModal103',
    description: 'Автоматически сгенерированный компонент SuccessModal103',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-icon104'] = {
    name: 'SuccessIcon104',
    description: 'Автоматически сгенерированный компонент SuccessIcon104',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-badge105'] = {
    name: 'SuccessBadge105',
    description: 'Автоматически сгенерированный компонент SuccessBadge105',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-alert106'] = {
    name: 'SuccessAlert106',
    description: 'Автоматически сгенерированный компонент SuccessAlert106',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-avatar107'] = {
    name: 'SuccessAvatar107',
    description: 'Автоматически сгенерированный компонент SuccessAvatar107',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-checkbox108'] = {
    name: 'SuccessCheckbox108',
    description: 'Автоматически сгенерированный компонент SuccessCheckbox108',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-radio109'] = {
    name: 'SuccessRadio109',
    description: 'Автоматически сгенерированный компонент SuccessRadio109',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-switch110'] = {
    name: 'SuccessSwitch110',
    description: 'Автоматически сгенерированный компонент SuccessSwitch110',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-slider111'] = {
    name: 'SuccessSlider111',
    description: 'Автоматически сгенерированный компонент SuccessSlider111',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-progress112'] = {
    name: 'SuccessProgress112',
    description: 'Автоматически сгенерированный компонент SuccessProgress112',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-tooltip113'] = {
    name: 'SuccessTooltip113',
    description: 'Автоматически сгенерированный компонент SuccessTooltip113',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-dropdown114'] = {
    name: 'SuccessDropdown114',
    description: 'Автоматически сгенерированный компонент SuccessDropdown114',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-list115'] = {
    name: 'SuccessList115',
    description: 'Автоматически сгенерированный компонент SuccessList115',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-table116'] = {
    name: 'SuccessTable116',
    description: 'Автоматически сгенерированный компонент SuccessTable116',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-tab117'] = {
    name: 'SuccessTab117',
    description: 'Автоматически сгенерированный компонент SuccessTab117',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-accordion118'] = {
    name: 'SuccessAccordion118',
    description: 'Автоматически сгенерированный компонент SuccessAccordion118',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-carousel119'] = {
    name: 'SuccessCarousel119',
    description: 'Автоматически сгенерированный компонент SuccessCarousel119',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-form120'] = {
    name: 'SuccessForm120',
    description: 'Автоматически сгенерированный компонент SuccessForm120',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-select121'] = {
    name: 'SuccessSelect121',
    description: 'Автоматически сгенерированный компонент SuccessSelect121',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-textarea122'] = {
    name: 'SuccessTextarea122',
    description: 'Автоматически сгенерированный компонент SuccessTextarea122',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-spinner123'] = {
    name: 'SuccessSpinner123',
    description: 'Автоматически сгенерированный компонент SuccessSpinner123',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-breadcrumb124'] = {
    name: 'SuccessBreadcrumb124',
    description: 'Автоматически сгенерированный компонент SuccessBreadcrumb124',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-pagination125'] = {
    name: 'SuccessPagination125',
    description: 'Автоматически сгенерированный компонент SuccessPagination125',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-navbar126'] = {
    name: 'SuccessNavbar126',
    description: 'Автоматически сгенерированный компонент SuccessNavbar126',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sidebar127'] = {
    name: 'SuccessSidebar127',
    description: 'Автоматически сгенерированный компонент SuccessSidebar127',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-footer128'] = {
    name: 'SuccessFooter128',
    description: 'Автоматически сгенерированный компонент SuccessFooter128',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-header129'] = {
    name: 'SuccessHeader129',
    description: 'Автоматически сгенерированный компонент SuccessHeader129',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-menu130'] = {
    name: 'SuccessMenu130',
    description: 'Автоматически сгенерированный компонент SuccessMenu130',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-panel131'] = {
    name: 'SuccessPanel131',
    description: 'Автоматически сгенерированный компонент SuccessPanel131',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-dialog132'] = {
    name: 'SuccessDialog132',
    description: 'Автоматически сгенерированный компонент SuccessDialog132',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-toast133'] = {
    name: 'SuccessToast133',
    description: 'Автоматически сгенерированный компонент SuccessToast133',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-notification134'] = {
    name: 'SuccessNotification134',
    description: 'Автоматически сгенерированный компонент SuccessNotification134',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-popover135'] = {
    name: 'SuccessPopover135',
    description: 'Автоматически сгенерированный компонент SuccessPopover135',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-calendar136'] = {
    name: 'SuccessCalendar136',
    description: 'Автоматически сгенерированный компонент SuccessCalendar136',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-date-picker137'] = {
    name: 'SuccessDatePicker137',
    description: 'Автоматически сгенерированный компонент SuccessDatePicker137',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-time-picker138'] = {
    name: 'SuccessTimePicker138',
    description: 'Автоматически сгенерированный компонент SuccessTimePicker138',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-color-picker139'] = {
    name: 'SuccessColorPicker139',
    description: 'Автоматически сгенерированный компонент SuccessColorPicker139',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-file-upload140'] = {
    name: 'SuccessFileUpload140',
    description: 'Автоматически сгенерированный компонент SuccessFileUpload140',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-rating141'] = {
    name: 'SuccessRating141',
    description: 'Автоматически сгенерированный компонент SuccessRating141',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-search142'] = {
    name: 'SuccessSearch142',
    description: 'Автоматически сгенерированный компонент SuccessSearch142',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-filter143'] = {
    name: 'SuccessFilter143',
    description: 'Автоматически сгенерированный компонент SuccessFilter143',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-stepper144'] = {
    name: 'SuccessStepper144',
    description: 'Автоматически сгенерированный компонент SuccessStepper144',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-timeline145'] = {
    name: 'SuccessTimeline145',
    description: 'Автоматически сгенерированный компонент SuccessTimeline145',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-chart146'] = {
    name: 'SuccessChart146',
    description: 'Автоматически сгенерированный компонент SuccessChart146',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-grid147'] = {
    name: 'SuccessGrid147',
    description: 'Автоматически сгенерированный компонент SuccessGrid147',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-layout148'] = {
    name: 'SuccessLayout148',
    description: 'Автоматически сгенерированный компонент SuccessLayout148',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-container149'] = {
    name: 'SuccessContainer149',
    description: 'Автоматически сгенерированный компонент SuccessContainer149',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-button150'] = {
    name: 'WarningButton150',
    description: 'Автоматически сгенерированный компонент WarningButton150',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-input151'] = {
    name: 'XsInput151',
    description: 'Автоматически сгенерированный компонент XsInput151',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-card152'] = {
    name: 'XsCard152',
    description: 'Автоматически сгенерированный компонент XsCard152',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-modal153'] = {
    name: 'XsModal153',
    description: 'Автоматически сгенерированный компонент XsModal153',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-icon154'] = {
    name: 'XsIcon154',
    description: 'Автоматически сгенерированный компонент XsIcon154',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-badge155'] = {
    name: 'XsBadge155',
    description: 'Автоматически сгенерированный компонент XsBadge155',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-alert156'] = {
    name: 'XsAlert156',
    description: 'Автоматически сгенерированный компонент XsAlert156',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-avatar157'] = {
    name: 'XsAvatar157',
    description: 'Автоматически сгенерированный компонент XsAvatar157',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-checkbox158'] = {
    name: 'XsCheckbox158',
    description: 'Автоматически сгенерированный компонент XsCheckbox158',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-radio159'] = {
    name: 'XsRadio159',
    description: 'Автоматически сгенерированный компонент XsRadio159',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-switch160'] = {
    name: 'XsSwitch160',
    description: 'Автоматически сгенерированный компонент XsSwitch160',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-slider161'] = {
    name: 'XsSlider161',
    description: 'Автоматически сгенерированный компонент XsSlider161',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-progress162'] = {
    name: 'XsProgress162',
    description: 'Автоматически сгенерированный компонент XsProgress162',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-tooltip163'] = {
    name: 'XsTooltip163',
    description: 'Автоматически сгенерированный компонент XsTooltip163',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-dropdown164'] = {
    name: 'XsDropdown164',
    description: 'Автоматически сгенерированный компонент XsDropdown164',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-list165'] = {
    name: 'XsList165',
    description: 'Автоматически сгенерированный компонент XsList165',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-table166'] = {
    name: 'XsTable166',
    description: 'Автоматически сгенерированный компонент XsTable166',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-tab167'] = {
    name: 'XsTab167',
    description: 'Автоматически сгенерированный компонент XsTab167',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-accordion168'] = {
    name: 'XsAccordion168',
    description: 'Автоматически сгенерированный компонент XsAccordion168',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-carousel169'] = {
    name: 'XsCarousel169',
    description: 'Автоматически сгенерированный компонент XsCarousel169',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-form170'] = {
    name: 'XsForm170',
    description: 'Автоматически сгенерированный компонент XsForm170',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-select171'] = {
    name: 'XsSelect171',
    description: 'Автоматически сгенерированный компонент XsSelect171',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-textarea172'] = {
    name: 'XsTextarea172',
    description: 'Автоматически сгенерированный компонент XsTextarea172',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-spinner173'] = {
    name: 'XsSpinner173',
    description: 'Автоматически сгенерированный компонент XsSpinner173',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-breadcrumb174'] = {
    name: 'XsBreadcrumb174',
    description: 'Автоматически сгенерированный компонент XsBreadcrumb174',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-pagination175'] = {
    name: 'XsPagination175',
    description: 'Автоматически сгенерированный компонент XsPagination175',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-navbar176'] = {
    name: 'XsNavbar176',
    description: 'Автоматически сгенерированный компонент XsNavbar176',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-sidebar177'] = {
    name: 'XsSidebar177',
    description: 'Автоматически сгенерированный компонент XsSidebar177',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-footer178'] = {
    name: 'XsFooter178',
    description: 'Автоматически сгенерированный компонент XsFooter178',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-header179'] = {
    name: 'XsHeader179',
    description: 'Автоматически сгенерированный компонент XsHeader179',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-menu180'] = {
    name: 'XsMenu180',
    description: 'Автоматически сгенерированный компонент XsMenu180',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-panel181'] = {
    name: 'XsPanel181',
    description: 'Автоматически сгенерированный компонент XsPanel181',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-dialog182'] = {
    name: 'XsDialog182',
    description: 'Автоматически сгенерированный компонент XsDialog182',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-toast183'] = {
    name: 'XsToast183',
    description: 'Автоматически сгенерированный компонент XsToast183',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-notification184'] = {
    name: 'XsNotification184',
    description: 'Автоматически сгенерированный компонент XsNotification184',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-popover185'] = {
    name: 'XsPopover185',
    description: 'Автоматически сгенерированный компонент XsPopover185',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-calendar186'] = {
    name: 'XsCalendar186',
    description: 'Автоматически сгенерированный компонент XsCalendar186',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-date-picker187'] = {
    name: 'XsDatePicker187',
    description: 'Автоматически сгенерированный компонент XsDatePicker187',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-time-picker188'] = {
    name: 'XsTimePicker188',
    description: 'Автоматически сгенерированный компонент XsTimePicker188',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-color-picker189'] = {
    name: 'XsColorPicker189',
    description: 'Автоматически сгенерированный компонент XsColorPicker189',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-file-upload190'] = {
    name: 'XsFileUpload190',
    description: 'Автоматически сгенерированный компонент XsFileUpload190',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-rating191'] = {
    name: 'XsRating191',
    description: 'Автоматически сгенерированный компонент XsRating191',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-search192'] = {
    name: 'XsSearch192',
    description: 'Автоматически сгенерированный компонент XsSearch192',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-filter193'] = {
    name: 'XsFilter193',
    description: 'Автоматически сгенерированный компонент XsFilter193',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-stepper194'] = {
    name: 'XsStepper194',
    description: 'Автоматически сгенерированный компонент XsStepper194',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-timeline195'] = {
    name: 'XsTimeline195',
    description: 'Автоматически сгенерированный компонент XsTimeline195',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-chart196'] = {
    name: 'XsChart196',
    description: 'Автоматически сгенерированный компонент XsChart196',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-grid197'] = {
    name: 'XsGrid197',
    description: 'Автоматически сгенерированный компонент XsGrid197',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-layout198'] = {
    name: 'XsLayout198',
    description: 'Автоматически сгенерированный компонент XsLayout198',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-container199'] = {
    name: 'XsContainer199',
    description: 'Автоматически сгенерированный компонент XsContainer199',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-button200'] = {
    name: 'XsButton200',
    description: 'Автоматически сгенерированный компонент XsButton200',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-input201'] = {
    name: 'XsInput201',
    description: 'Автоматически сгенерированный компонент XsInput201',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-card202'] = {
    name: 'XsCard202',
    description: 'Автоматически сгенерированный компонент XsCard202',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-modal203'] = {
    name: 'XsModal203',
    description: 'Автоматически сгенерированный компонент XsModal203',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-icon204'] = {
    name: 'XsIcon204',
    description: 'Автоматически сгенерированный компонент XsIcon204',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-badge205'] = {
    name: 'XsBadge205',
    description: 'Автоматически сгенерированный компонент XsBadge205',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-alert206'] = {
    name: 'XsAlert206',
    description: 'Автоматически сгенерированный компонент XsAlert206',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-avatar207'] = {
    name: 'XsAvatar207',
    description: 'Автоматически сгенерированный компонент XsAvatar207',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-checkbox208'] = {
    name: 'XsCheckbox208',
    description: 'Автоматически сгенерированный компонент XsCheckbox208',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-radio209'] = {
    name: 'XsRadio209',
    description: 'Автоматически сгенерированный компонент XsRadio209',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-switch210'] = {
    name: 'XsSwitch210',
    description: 'Автоматически сгенерированный компонент XsSwitch210',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-slider211'] = {
    name: 'XsSlider211',
    description: 'Автоматически сгенерированный компонент XsSlider211',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-progress212'] = {
    name: 'XsProgress212',
    description: 'Автоматически сгенерированный компонент XsProgress212',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-tooltip213'] = {
    name: 'XsTooltip213',
    description: 'Автоматически сгенерированный компонент XsTooltip213',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-dropdown214'] = {
    name: 'XsDropdown214',
    description: 'Автоматически сгенерированный компонент XsDropdown214',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-list215'] = {
    name: 'XsList215',
    description: 'Автоматически сгенерированный компонент XsList215',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-table216'] = {
    name: 'XsTable216',
    description: 'Автоматически сгенерированный компонент XsTable216',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-tab217'] = {
    name: 'XsTab217',
    description: 'Автоматически сгенерированный компонент XsTab217',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-accordion218'] = {
    name: 'XsAccordion218',
    description: 'Автоматически сгенерированный компонент XsAccordion218',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-carousel219'] = {
    name: 'XsCarousel219',
    description: 'Автоматически сгенерированный компонент XsCarousel219',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-form220'] = {
    name: 'XsForm220',
    description: 'Автоматически сгенерированный компонент XsForm220',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-select221'] = {
    name: 'XsSelect221',
    description: 'Автоматически сгенерированный компонент XsSelect221',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-textarea222'] = {
    name: 'XsTextarea222',
    description: 'Автоматически сгенерированный компонент XsTextarea222',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-spinner223'] = {
    name: 'XsSpinner223',
    description: 'Автоматически сгенерированный компонент XsSpinner223',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-breadcrumb224'] = {
    name: 'XsBreadcrumb224',
    description: 'Автоматически сгенерированный компонент XsBreadcrumb224',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-pagination225'] = {
    name: 'XsPagination225',
    description: 'Автоматически сгенерированный компонент XsPagination225',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-navbar226'] = {
    name: 'XsNavbar226',
    description: 'Автоматически сгенерированный компонент XsNavbar226',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-sidebar227'] = {
    name: 'XsSidebar227',
    description: 'Автоматически сгенерированный компонент XsSidebar227',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-footer228'] = {
    name: 'XsFooter228',
    description: 'Автоматически сгенерированный компонент XsFooter228',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-header229'] = {
    name: 'XsHeader229',
    description: 'Автоматически сгенерированный компонент XsHeader229',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-menu230'] = {
    name: 'XsMenu230',
    description: 'Автоматически сгенерированный компонент XsMenu230',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-panel231'] = {
    name: 'XsPanel231',
    description: 'Автоматически сгенерированный компонент XsPanel231',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-dialog232'] = {
    name: 'XsDialog232',
    description: 'Автоматически сгенерированный компонент XsDialog232',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-toast233'] = {
    name: 'XsToast233',
    description: 'Автоматически сгенерированный компонент XsToast233',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-notification234'] = {
    name: 'XsNotification234',
    description: 'Автоматически сгенерированный компонент XsNotification234',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-popover235'] = {
    name: 'XsPopover235',
    description: 'Автоматически сгенерированный компонент XsPopover235',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-calendar236'] = {
    name: 'XsCalendar236',
    description: 'Автоматически сгенерированный компонент XsCalendar236',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-date-picker237'] = {
    name: 'XsDatePicker237',
    description: 'Автоматически сгенерированный компонент XsDatePicker237',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-time-picker238'] = {
    name: 'XsTimePicker238',
    description: 'Автоматически сгенерированный компонент XsTimePicker238',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-color-picker239'] = {
    name: 'XsColorPicker239',
    description: 'Автоматически сгенерированный компонент XsColorPicker239',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-file-upload240'] = {
    name: 'XsFileUpload240',
    description: 'Автоматически сгенерированный компонент XsFileUpload240',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-rating241'] = {
    name: 'XsRating241',
    description: 'Автоматически сгенерированный компонент XsRating241',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-search242'] = {
    name: 'XsSearch242',
    description: 'Автоматически сгенерированный компонент XsSearch242',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-filter243'] = {
    name: 'XsFilter243',
    description: 'Автоматически сгенерированный компонент XsFilter243',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-stepper244'] = {
    name: 'XsStepper244',
    description: 'Автоматически сгенерированный компонент XsStepper244',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-timeline245'] = {
    name: 'XsTimeline245',
    description: 'Автоматически сгенерированный компонент XsTimeline245',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-chart246'] = {
    name: 'XsChart246',
    description: 'Автоматически сгенерированный компонент XsChart246',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-grid247'] = {
    name: 'XsGrid247',
    description: 'Автоматически сгенерированный компонент XsGrid247',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-layout248'] = {
    name: 'XsLayout248',
    description: 'Автоматически сгенерированный компонент XsLayout248',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-container249'] = {
    name: 'XsContainer249',
    description: 'Автоматически сгенерированный компонент XsContainer249',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-button250'] = {
    name: 'XsButton250',
    description: 'Автоматически сгенерированный компонент XsButton250',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-input251'] = {
    name: 'XsInput251',
    description: 'Автоматически сгенерированный компонент XsInput251',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-card252'] = {
    name: 'XsCard252',
    description: 'Автоматически сгенерированный компонент XsCard252',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-modal253'] = {
    name: 'XsModal253',
    description: 'Автоматически сгенерированный компонент XsModal253',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-icon254'] = {
    name: 'XsIcon254',
    description: 'Автоматически сгенерированный компонент XsIcon254',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-badge255'] = {
    name: 'XsBadge255',
    description: 'Автоматически сгенерированный компонент XsBadge255',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-alert256'] = {
    name: 'XsAlert256',
    description: 'Автоматически сгенерированный компонент XsAlert256',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-avatar257'] = {
    name: 'XsAvatar257',
    description: 'Автоматически сгенерированный компонент XsAvatar257',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-checkbox258'] = {
    name: 'XsCheckbox258',
    description: 'Автоматически сгенерированный компонент XsCheckbox258',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-radio259'] = {
    name: 'XsRadio259',
    description: 'Автоматически сгенерированный компонент XsRadio259',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-switch260'] = {
    name: 'XsSwitch260',
    description: 'Автоматически сгенерированный компонент XsSwitch260',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-slider261'] = {
    name: 'XsSlider261',
    description: 'Автоматически сгенерированный компонент XsSlider261',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-progress262'] = {
    name: 'XsProgress262',
    description: 'Автоматически сгенерированный компонент XsProgress262',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-tooltip263'] = {
    name: 'XsTooltip263',
    description: 'Автоматически сгенерированный компонент XsTooltip263',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-dropdown264'] = {
    name: 'XsDropdown264',
    description: 'Автоматически сгенерированный компонент XsDropdown264',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-list265'] = {
    name: 'XsList265',
    description: 'Автоматически сгенерированный компонент XsList265',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-table266'] = {
    name: 'XsTable266',
    description: 'Автоматически сгенерированный компонент XsTable266',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-tab267'] = {
    name: 'XsTab267',
    description: 'Автоматически сгенерированный компонент XsTab267',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-accordion268'] = {
    name: 'XsAccordion268',
    description: 'Автоматически сгенерированный компонент XsAccordion268',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-carousel269'] = {
    name: 'XsCarousel269',
    description: 'Автоматически сгенерированный компонент XsCarousel269',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-form270'] = {
    name: 'XsForm270',
    description: 'Автоматически сгенерированный компонент XsForm270',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-select271'] = {
    name: 'XsSelect271',
    description: 'Автоматически сгенерированный компонент XsSelect271',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-textarea272'] = {
    name: 'XsTextarea272',
    description: 'Автоматически сгенерированный компонент XsTextarea272',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-spinner273'] = {
    name: 'XsSpinner273',
    description: 'Автоматически сгенерированный компонент XsSpinner273',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-breadcrumb274'] = {
    name: 'XsBreadcrumb274',
    description: 'Автоматически сгенерированный компонент XsBreadcrumb274',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-pagination275'] = {
    name: 'XsPagination275',
    description: 'Автоматически сгенерированный компонент XsPagination275',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-navbar276'] = {
    name: 'XsNavbar276',
    description: 'Автоматически сгенерированный компонент XsNavbar276',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-sidebar277'] = {
    name: 'XsSidebar277',
    description: 'Автоматически сгенерированный компонент XsSidebar277',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-footer278'] = {
    name: 'XsFooter278',
    description: 'Автоматически сгенерированный компонент XsFooter278',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-header279'] = {
    name: 'XsHeader279',
    description: 'Автоматически сгенерированный компонент XsHeader279',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-menu280'] = {
    name: 'XsMenu280',
    description: 'Автоматически сгенерированный компонент XsMenu280',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-panel281'] = {
    name: 'XsPanel281',
    description: 'Автоматически сгенерированный компонент XsPanel281',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-dialog282'] = {
    name: 'XsDialog282',
    description: 'Автоматически сгенерированный компонент XsDialog282',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-toast283'] = {
    name: 'XsToast283',
    description: 'Автоматически сгенерированный компонент XsToast283',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-notification284'] = {
    name: 'XsNotification284',
    description: 'Автоматически сгенерированный компонент XsNotification284',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-popover285'] = {
    name: 'XsPopover285',
    description: 'Автоматически сгенерированный компонент XsPopover285',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-calendar286'] = {
    name: 'XsCalendar286',
    description: 'Автоматически сгенерированный компонент XsCalendar286',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-date-picker287'] = {
    name: 'XsDatePicker287',
    description: 'Автоматически сгенерированный компонент XsDatePicker287',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-time-picker288'] = {
    name: 'XsTimePicker288',
    description: 'Автоматически сгенерированный компонент XsTimePicker288',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-color-picker289'] = {
    name: 'XsColorPicker289',
    description: 'Автоматически сгенерированный компонент XsColorPicker289',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-file-upload290'] = {
    name: 'XsFileUpload290',
    description: 'Автоматически сгенерированный компонент XsFileUpload290',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-rating291'] = {
    name: 'XsRating291',
    description: 'Автоматически сгенерированный компонент XsRating291',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-search292'] = {
    name: 'XsSearch292',
    description: 'Автоматически сгенерированный компонент XsSearch292',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-filter293'] = {
    name: 'XsFilter293',
    description: 'Автоматически сгенерированный компонент XsFilter293',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-stepper294'] = {
    name: 'XsStepper294',
    description: 'Автоматически сгенерированный компонент XsStepper294',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-timeline295'] = {
    name: 'XsTimeline295',
    description: 'Автоматически сгенерированный компонент XsTimeline295',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-chart296'] = {
    name: 'XsChart296',
    description: 'Автоматически сгенерированный компонент XsChart296',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-grid297'] = {
    name: 'XsGrid297',
    description: 'Автоматически сгенерированный компонент XsGrid297',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-layout298'] = {
    name: 'XsLayout298',
    description: 'Автоматически сгенерированный компонент XsLayout298',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-container299'] = {
    name: 'XsContainer299',
    description: 'Автоматически сгенерированный компонент XsContainer299',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-xs-button300'] = {
    name: 'XsButton300',
    description: 'Автоматически сгенерированный компонент XsButton300',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-input301'] = {
    name: 'LightXsInput301',
    description: 'Автоматически сгенерированный компонент LightXsInput301',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-card302'] = {
    name: 'LightXsCard302',
    description: 'Автоматически сгенерированный компонент LightXsCard302',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-modal303'] = {
    name: 'LightXsModal303',
    description: 'Автоматически сгенерированный компонент LightXsModal303',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-icon304'] = {
    name: 'LightXsIcon304',
    description: 'Автоматически сгенерированный компонент LightXsIcon304',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-badge305'] = {
    name: 'LightXsBadge305',
    description: 'Автоматически сгенерированный компонент LightXsBadge305',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-alert306'] = {
    name: 'LightXsAlert306',
    description: 'Автоматически сгенерированный компонент LightXsAlert306',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-avatar307'] = {
    name: 'LightXsAvatar307',
    description: 'Автоматически сгенерированный компонент LightXsAvatar307',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-checkbox308'] = {
    name: 'LightXsCheckbox308',
    description: 'Автоматически сгенерированный компонент LightXsCheckbox308',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-radio309'] = {
    name: 'LightXsRadio309',
    description: 'Автоматически сгенерированный компонент LightXsRadio309',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-switch310'] = {
    name: 'LightXsSwitch310',
    description: 'Автоматически сгенерированный компонент LightXsSwitch310',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-slider311'] = {
    name: 'LightXsSlider311',
    description: 'Автоматически сгенерированный компонент LightXsSlider311',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-progress312'] = {
    name: 'LightXsProgress312',
    description: 'Автоматически сгенерированный компонент LightXsProgress312',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-tooltip313'] = {
    name: 'LightXsTooltip313',
    description: 'Автоматически сгенерированный компонент LightXsTooltip313',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-dropdown314'] = {
    name: 'LightXsDropdown314',
    description: 'Автоматически сгенерированный компонент LightXsDropdown314',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-list315'] = {
    name: 'LightXsList315',
    description: 'Автоматически сгенерированный компонент LightXsList315',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-table316'] = {
    name: 'LightXsTable316',
    description: 'Автоматически сгенерированный компонент LightXsTable316',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-tab317'] = {
    name: 'LightXsTab317',
    description: 'Автоматически сгенерированный компонент LightXsTab317',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-accordion318'] = {
    name: 'LightXsAccordion318',
    description: 'Автоматически сгенерированный компонент LightXsAccordion318',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-carousel319'] = {
    name: 'LightXsCarousel319',
    description: 'Автоматически сгенерированный компонент LightXsCarousel319',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-form320'] = {
    name: 'LightXsForm320',
    description: 'Автоматически сгенерированный компонент LightXsForm320',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-select321'] = {
    name: 'LightXsSelect321',
    description: 'Автоматически сгенерированный компонент LightXsSelect321',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-textarea322'] = {
    name: 'LightXsTextarea322',
    description: 'Автоматически сгенерированный компонент LightXsTextarea322',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-spinner323'] = {
    name: 'LightXsSpinner323',
    description: 'Автоматически сгенерированный компонент LightXsSpinner323',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-breadcrumb324'] = {
    name: 'LightXsBreadcrumb324',
    description: 'Автоматически сгенерированный компонент LightXsBreadcrumb324',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-pagination325'] = {
    name: 'LightXsPagination325',
    description: 'Автоматически сгенерированный компонент LightXsPagination325',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-navbar326'] = {
    name: 'LightXsNavbar326',
    description: 'Автоматически сгенерированный компонент LightXsNavbar326',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-sidebar327'] = {
    name: 'LightXsSidebar327',
    description: 'Автоматически сгенерированный компонент LightXsSidebar327',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-footer328'] = {
    name: 'LightXsFooter328',
    description: 'Автоматически сгенерированный компонент LightXsFooter328',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-header329'] = {
    name: 'LightXsHeader329',
    description: 'Автоматически сгенерированный компонент LightXsHeader329',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-menu330'] = {
    name: 'LightXsMenu330',
    description: 'Автоматически сгенерированный компонент LightXsMenu330',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-panel331'] = {
    name: 'LightXsPanel331',
    description: 'Автоматически сгенерированный компонент LightXsPanel331',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-dialog332'] = {
    name: 'LightXsDialog332',
    description: 'Автоматически сгенерированный компонент LightXsDialog332',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-toast333'] = {
    name: 'LightXsToast333',
    description: 'Автоматически сгенерированный компонент LightXsToast333',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-notification334'] = {
    name: 'LightXsNotification334',
    description: 'Автоматически сгенерированный компонент LightXsNotification334',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-popover335'] = {
    name: 'LightXsPopover335',
    description: 'Автоматически сгенерированный компонент LightXsPopover335',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-calendar336'] = {
    name: 'LightXsCalendar336',
    description: 'Автоматически сгенерированный компонент LightXsCalendar336',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-date-picker337'] = {
    name: 'LightXsDatePicker337',
    description: 'Автоматически сгенерированный компонент LightXsDatePicker337',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-time-picker338'] = {
    name: 'LightXsTimePicker338',
    description: 'Автоматически сгенерированный компонент LightXsTimePicker338',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-color-picker339'] = {
    name: 'LightXsColorPicker339',
    description: 'Автоматически сгенерированный компонент LightXsColorPicker339',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-file-upload340'] = {
    name: 'LightXsFileUpload340',
    description: 'Автоматически сгенерированный компонент LightXsFileUpload340',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-rating341'] = {
    name: 'LightXsRating341',
    description: 'Автоматически сгенерированный компонент LightXsRating341',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-search342'] = {
    name: 'LightXsSearch342',
    description: 'Автоматически сгенерированный компонент LightXsSearch342',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-filter343'] = {
    name: 'LightXsFilter343',
    description: 'Автоматически сгенерированный компонент LightXsFilter343',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-stepper344'] = {
    name: 'LightXsStepper344',
    description: 'Автоматически сгенерированный компонент LightXsStepper344',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-timeline345'] = {
    name: 'LightXsTimeline345',
    description: 'Автоматически сгенерированный компонент LightXsTimeline345',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-chart346'] = {
    name: 'LightXsChart346',
    description: 'Автоматически сгенерированный компонент LightXsChart346',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-grid347'] = {
    name: 'LightXsGrid347',
    description: 'Автоматически сгенерированный компонент LightXsGrid347',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-layout348'] = {
    name: 'LightXsLayout348',
    description: 'Автоматически сгенерированный компонент LightXsLayout348',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-xs-container349'] = {
    name: 'LightXsContainer349',
    description: 'Автоматически сгенерированный компонент LightXsContainer349',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-button350'] = {
    name: 'DarkXsButton350',
    description: 'Автоматически сгенерированный компонент DarkXsButton350',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-input351'] = {
    name: 'DarkXsInput351',
    description: 'Автоматически сгенерированный компонент DarkXsInput351',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-card352'] = {
    name: 'DarkXsCard352',
    description: 'Автоматически сгенерированный компонент DarkXsCard352',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-modal353'] = {
    name: 'DarkXsModal353',
    description: 'Автоматически сгенерированный компонент DarkXsModal353',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-icon354'] = {
    name: 'DarkXsIcon354',
    description: 'Автоматически сгенерированный компонент DarkXsIcon354',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-badge355'] = {
    name: 'DarkXsBadge355',
    description: 'Автоматически сгенерированный компонент DarkXsBadge355',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-alert356'] = {
    name: 'DarkXsAlert356',
    description: 'Автоматически сгенерированный компонент DarkXsAlert356',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-avatar357'] = {
    name: 'DarkXsAvatar357',
    description: 'Автоматически сгенерированный компонент DarkXsAvatar357',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-checkbox358'] = {
    name: 'DarkXsCheckbox358',
    description: 'Автоматически сгенерированный компонент DarkXsCheckbox358',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-radio359'] = {
    name: 'DarkXsRadio359',
    description: 'Автоматически сгенерированный компонент DarkXsRadio359',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-switch360'] = {
    name: 'DarkXsSwitch360',
    description: 'Автоматически сгенерированный компонент DarkXsSwitch360',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-slider361'] = {
    name: 'DarkXsSlider361',
    description: 'Автоматически сгенерированный компонент DarkXsSlider361',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-progress362'] = {
    name: 'DarkXsProgress362',
    description: 'Автоматически сгенерированный компонент DarkXsProgress362',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-tooltip363'] = {
    name: 'DarkXsTooltip363',
    description: 'Автоматически сгенерированный компонент DarkXsTooltip363',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-dropdown364'] = {
    name: 'DarkXsDropdown364',
    description: 'Автоматически сгенерированный компонент DarkXsDropdown364',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-list365'] = {
    name: 'DarkXsList365',
    description: 'Автоматически сгенерированный компонент DarkXsList365',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-table366'] = {
    name: 'DarkXsTable366',
    description: 'Автоматически сгенерированный компонент DarkXsTable366',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-tab367'] = {
    name: 'DarkXsTab367',
    description: 'Автоматически сгенерированный компонент DarkXsTab367',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-accordion368'] = {
    name: 'DarkXsAccordion368',
    description: 'Автоматически сгенерированный компонент DarkXsAccordion368',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-carousel369'] = {
    name: 'DarkXsCarousel369',
    description: 'Автоматически сгенерированный компонент DarkXsCarousel369',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-form370'] = {
    name: 'DarkXsForm370',
    description: 'Автоматически сгенерированный компонент DarkXsForm370',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-select371'] = {
    name: 'DarkXsSelect371',
    description: 'Автоматически сгенерированный компонент DarkXsSelect371',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-textarea372'] = {
    name: 'DarkXsTextarea372',
    description: 'Автоматически сгенерированный компонент DarkXsTextarea372',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-spinner373'] = {
    name: 'DarkXsSpinner373',
    description: 'Автоматически сгенерированный компонент DarkXsSpinner373',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-breadcrumb374'] = {
    name: 'DarkXsBreadcrumb374',
    description: 'Автоматически сгенерированный компонент DarkXsBreadcrumb374',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-pagination375'] = {
    name: 'DarkXsPagination375',
    description: 'Автоматически сгенерированный компонент DarkXsPagination375',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-navbar376'] = {
    name: 'DarkXsNavbar376',
    description: 'Автоматически сгенерированный компонент DarkXsNavbar376',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-sidebar377'] = {
    name: 'DarkXsSidebar377',
    description: 'Автоматически сгенерированный компонент DarkXsSidebar377',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-footer378'] = {
    name: 'DarkXsFooter378',
    description: 'Автоматически сгенерированный компонент DarkXsFooter378',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-header379'] = {
    name: 'DarkXsHeader379',
    description: 'Автоматически сгенерированный компонент DarkXsHeader379',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-menu380'] = {
    name: 'DarkXsMenu380',
    description: 'Автоматически сгенерированный компонент DarkXsMenu380',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-panel381'] = {
    name: 'DarkXsPanel381',
    description: 'Автоматически сгенерированный компонент DarkXsPanel381',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-dialog382'] = {
    name: 'DarkXsDialog382',
    description: 'Автоматически сгенерированный компонент DarkXsDialog382',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-toast383'] = {
    name: 'DarkXsToast383',
    description: 'Автоматически сгенерированный компонент DarkXsToast383',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-notification384'] = {
    name: 'DarkXsNotification384',
    description: 'Автоматически сгенерированный компонент DarkXsNotification384',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-popover385'] = {
    name: 'DarkXsPopover385',
    description: 'Автоматически сгенерированный компонент DarkXsPopover385',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-calendar386'] = {
    name: 'DarkXsCalendar386',
    description: 'Автоматически сгенерированный компонент DarkXsCalendar386',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-date-picker387'] = {
    name: 'DarkXsDatePicker387',
    description: 'Автоматически сгенерированный компонент DarkXsDatePicker387',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-time-picker388'] = {
    name: 'DarkXsTimePicker388',
    description: 'Автоматически сгенерированный компонент DarkXsTimePicker388',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-color-picker389'] = {
    name: 'DarkXsColorPicker389',
    description: 'Автоматически сгенерированный компонент DarkXsColorPicker389',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-file-upload390'] = {
    name: 'DarkXsFileUpload390',
    description: 'Автоматически сгенерированный компонент DarkXsFileUpload390',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-rating391'] = {
    name: 'DarkXsRating391',
    description: 'Автоматически сгенерированный компонент DarkXsRating391',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-search392'] = {
    name: 'DarkXsSearch392',
    description: 'Автоматически сгенерированный компонент DarkXsSearch392',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-filter393'] = {
    name: 'DarkXsFilter393',
    description: 'Автоматически сгенерированный компонент DarkXsFilter393',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-stepper394'] = {
    name: 'DarkXsStepper394',
    description: 'Автоматически сгенерированный компонент DarkXsStepper394',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-timeline395'] = {
    name: 'DarkXsTimeline395',
    description: 'Автоматически сгенерированный компонент DarkXsTimeline395',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-chart396'] = {
    name: 'DarkXsChart396',
    description: 'Автоматически сгенерированный компонент DarkXsChart396',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-grid397'] = {
    name: 'DarkXsGrid397',
    description: 'Автоматически сгенерированный компонент DarkXsGrid397',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-layout398'] = {
    name: 'DarkXsLayout398',
    description: 'Автоматически сгенерированный компонент DarkXsLayout398',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-xs-container399'] = {
    name: 'DarkXsContainer399',
    description: 'Автоматически сгенерированный компонент DarkXsContainer399',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-button400'] = {
    name: 'PrimarySmButton400',
    description: 'Автоматически сгенерированный компонент PrimarySmButton400',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-input401'] = {
    name: 'PrimarySmInput401',
    description: 'Автоматически сгенерированный компонент PrimarySmInput401',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-card402'] = {
    name: 'PrimarySmCard402',
    description: 'Автоматически сгенерированный компонент PrimarySmCard402',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-modal403'] = {
    name: 'PrimarySmModal403',
    description: 'Автоматически сгенерированный компонент PrimarySmModal403',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-icon404'] = {
    name: 'PrimarySmIcon404',
    description: 'Автоматически сгенерированный компонент PrimarySmIcon404',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-badge405'] = {
    name: 'PrimarySmBadge405',
    description: 'Автоматически сгенерированный компонент PrimarySmBadge405',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-alert406'] = {
    name: 'PrimarySmAlert406',
    description: 'Автоматически сгенерированный компонент PrimarySmAlert406',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-avatar407'] = {
    name: 'PrimarySmAvatar407',
    description: 'Автоматически сгенерированный компонент PrimarySmAvatar407',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-checkbox408'] = {
    name: 'PrimarySmCheckbox408',
    description: 'Автоматически сгенерированный компонент PrimarySmCheckbox408',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-radio409'] = {
    name: 'PrimarySmRadio409',
    description: 'Автоматически сгенерированный компонент PrimarySmRadio409',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-switch410'] = {
    name: 'PrimarySmSwitch410',
    description: 'Автоматически сгенерированный компонент PrimarySmSwitch410',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-slider411'] = {
    name: 'PrimarySmSlider411',
    description: 'Автоматически сгенерированный компонент PrimarySmSlider411',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-progress412'] = {
    name: 'PrimarySmProgress412',
    description: 'Автоматически сгенерированный компонент PrimarySmProgress412',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-tooltip413'] = {
    name: 'PrimarySmTooltip413',
    description: 'Автоматически сгенерированный компонент PrimarySmTooltip413',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-dropdown414'] = {
    name: 'PrimarySmDropdown414',
    description: 'Автоматически сгенерированный компонент PrimarySmDropdown414',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-list415'] = {
    name: 'PrimarySmList415',
    description: 'Автоматически сгенерированный компонент PrimarySmList415',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-table416'] = {
    name: 'PrimarySmTable416',
    description: 'Автоматически сгенерированный компонент PrimarySmTable416',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-tab417'] = {
    name: 'PrimarySmTab417',
    description: 'Автоматически сгенерированный компонент PrimarySmTab417',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-accordion418'] = {
    name: 'PrimarySmAccordion418',
    description: 'Автоматически сгенерированный компонент PrimarySmAccordion418',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-carousel419'] = {
    name: 'PrimarySmCarousel419',
    description: 'Автоматически сгенерированный компонент PrimarySmCarousel419',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-form420'] = {
    name: 'PrimarySmForm420',
    description: 'Автоматически сгенерированный компонент PrimarySmForm420',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-select421'] = {
    name: 'PrimarySmSelect421',
    description: 'Автоматически сгенерированный компонент PrimarySmSelect421',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-textarea422'] = {
    name: 'PrimarySmTextarea422',
    description: 'Автоматически сгенерированный компонент PrimarySmTextarea422',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-spinner423'] = {
    name: 'PrimarySmSpinner423',
    description: 'Автоматически сгенерированный компонент PrimarySmSpinner423',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-breadcrumb424'] = {
    name: 'PrimarySmBreadcrumb424',
    description: 'Автоматически сгенерированный компонент PrimarySmBreadcrumb424',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-pagination425'] = {
    name: 'PrimarySmPagination425',
    description: 'Автоматически сгенерированный компонент PrimarySmPagination425',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-navbar426'] = {
    name: 'PrimarySmNavbar426',
    description: 'Автоматически сгенерированный компонент PrimarySmNavbar426',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-sidebar427'] = {
    name: 'PrimarySmSidebar427',
    description: 'Автоматически сгенерированный компонент PrimarySmSidebar427',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-footer428'] = {
    name: 'PrimarySmFooter428',
    description: 'Автоматически сгенерированный компонент PrimarySmFooter428',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-header429'] = {
    name: 'PrimarySmHeader429',
    description: 'Автоматически сгенерированный компонент PrimarySmHeader429',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-menu430'] = {
    name: 'PrimarySmMenu430',
    description: 'Автоматически сгенерированный компонент PrimarySmMenu430',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-panel431'] = {
    name: 'PrimarySmPanel431',
    description: 'Автоматически сгенерированный компонент PrimarySmPanel431',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-dialog432'] = {
    name: 'PrimarySmDialog432',
    description: 'Автоматически сгенерированный компонент PrimarySmDialog432',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-toast433'] = {
    name: 'PrimarySmToast433',
    description: 'Автоматически сгенерированный компонент PrimarySmToast433',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-notification434'] = {
    name: 'PrimarySmNotification434',
    description: 'Автоматически сгенерированный компонент PrimarySmNotification434',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-popover435'] = {
    name: 'PrimarySmPopover435',
    description: 'Автоматически сгенерированный компонент PrimarySmPopover435',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-calendar436'] = {
    name: 'PrimarySmCalendar436',
    description: 'Автоматически сгенерированный компонент PrimarySmCalendar436',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-date-picker437'] = {
    name: 'PrimarySmDatePicker437',
    description: 'Автоматически сгенерированный компонент PrimarySmDatePicker437',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-time-picker438'] = {
    name: 'PrimarySmTimePicker438',
    description: 'Автоматически сгенерированный компонент PrimarySmTimePicker438',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-color-picker439'] = {
    name: 'PrimarySmColorPicker439',
    description: 'Автоматически сгенерированный компонент PrimarySmColorPicker439',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-file-upload440'] = {
    name: 'PrimarySmFileUpload440',
    description: 'Автоматически сгенерированный компонент PrimarySmFileUpload440',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-rating441'] = {
    name: 'PrimarySmRating441',
    description: 'Автоматически сгенерированный компонент PrimarySmRating441',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-search442'] = {
    name: 'PrimarySmSearch442',
    description: 'Автоматически сгенерированный компонент PrimarySmSearch442',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-filter443'] = {
    name: 'PrimarySmFilter443',
    description: 'Автоматически сгенерированный компонент PrimarySmFilter443',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-stepper444'] = {
    name: 'PrimarySmStepper444',
    description: 'Автоматически сгенерированный компонент PrimarySmStepper444',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-timeline445'] = {
    name: 'PrimarySmTimeline445',
    description: 'Автоматически сгенерированный компонент PrimarySmTimeline445',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-chart446'] = {
    name: 'PrimarySmChart446',
    description: 'Автоматически сгенерированный компонент PrimarySmChart446',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-grid447'] = {
    name: 'PrimarySmGrid447',
    description: 'Автоматически сгенерированный компонент PrimarySmGrid447',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-layout448'] = {
    name: 'PrimarySmLayout448',
    description: 'Автоматически сгенерированный компонент PrimarySmLayout448',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-primary-sm-container449'] = {
    name: 'PrimarySmContainer449',
    description: 'Автоматически сгенерированный компонент PrimarySmContainer449',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-button450'] = {
    name: 'SecondarySmButton450',
    description: 'Автоматически сгенерированный компонент SecondarySmButton450',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-input451'] = {
    name: 'SecondarySmInput451',
    description: 'Автоматически сгенерированный компонент SecondarySmInput451',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-card452'] = {
    name: 'SecondarySmCard452',
    description: 'Автоматически сгенерированный компонент SecondarySmCard452',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-modal453'] = {
    name: 'SecondarySmModal453',
    description: 'Автоматически сгенерированный компонент SecondarySmModal453',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-icon454'] = {
    name: 'SecondarySmIcon454',
    description: 'Автоматически сгенерированный компонент SecondarySmIcon454',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-badge455'] = {
    name: 'SecondarySmBadge455',
    description: 'Автоматически сгенерированный компонент SecondarySmBadge455',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-alert456'] = {
    name: 'SecondarySmAlert456',
    description: 'Автоматически сгенерированный компонент SecondarySmAlert456',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-avatar457'] = {
    name: 'SecondarySmAvatar457',
    description: 'Автоматически сгенерированный компонент SecondarySmAvatar457',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-checkbox458'] = {
    name: 'SecondarySmCheckbox458',
    description: 'Автоматически сгенерированный компонент SecondarySmCheckbox458',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-radio459'] = {
    name: 'SecondarySmRadio459',
    description: 'Автоматически сгенерированный компонент SecondarySmRadio459',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-switch460'] = {
    name: 'SecondarySmSwitch460',
    description: 'Автоматически сгенерированный компонент SecondarySmSwitch460',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-slider461'] = {
    name: 'SecondarySmSlider461',
    description: 'Автоматически сгенерированный компонент SecondarySmSlider461',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-progress462'] = {
    name: 'SecondarySmProgress462',
    description: 'Автоматически сгенерированный компонент SecondarySmProgress462',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-tooltip463'] = {
    name: 'SecondarySmTooltip463',
    description: 'Автоматически сгенерированный компонент SecondarySmTooltip463',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-dropdown464'] = {
    name: 'SecondarySmDropdown464',
    description: 'Автоматически сгенерированный компонент SecondarySmDropdown464',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-list465'] = {
    name: 'SecondarySmList465',
    description: 'Автоматически сгенерированный компонент SecondarySmList465',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-table466'] = {
    name: 'SecondarySmTable466',
    description: 'Автоматически сгенерированный компонент SecondarySmTable466',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-tab467'] = {
    name: 'SecondarySmTab467',
    description: 'Автоматически сгенерированный компонент SecondarySmTab467',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-accordion468'] = {
    name: 'SecondarySmAccordion468',
    description: 'Автоматически сгенерированный компонент SecondarySmAccordion468',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-carousel469'] = {
    name: 'SecondarySmCarousel469',
    description: 'Автоматически сгенерированный компонент SecondarySmCarousel469',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-form470'] = {
    name: 'SecondarySmForm470',
    description: 'Автоматически сгенерированный компонент SecondarySmForm470',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-select471'] = {
    name: 'SecondarySmSelect471',
    description: 'Автоматически сгенерированный компонент SecondarySmSelect471',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-textarea472'] = {
    name: 'SecondarySmTextarea472',
    description: 'Автоматически сгенерированный компонент SecondarySmTextarea472',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-spinner473'] = {
    name: 'SecondarySmSpinner473',
    description: 'Автоматически сгенерированный компонент SecondarySmSpinner473',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-breadcrumb474'] = {
    name: 'SecondarySmBreadcrumb474',
    description: 'Автоматически сгенерированный компонент SecondarySmBreadcrumb474',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-pagination475'] = {
    name: 'SecondarySmPagination475',
    description: 'Автоматически сгенерированный компонент SecondarySmPagination475',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-navbar476'] = {
    name: 'SecondarySmNavbar476',
    description: 'Автоматически сгенерированный компонент SecondarySmNavbar476',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-sidebar477'] = {
    name: 'SecondarySmSidebar477',
    description: 'Автоматически сгенерированный компонент SecondarySmSidebar477',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-footer478'] = {
    name: 'SecondarySmFooter478',
    description: 'Автоматически сгенерированный компонент SecondarySmFooter478',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-header479'] = {
    name: 'SecondarySmHeader479',
    description: 'Автоматически сгенерированный компонент SecondarySmHeader479',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-menu480'] = {
    name: 'SecondarySmMenu480',
    description: 'Автоматически сгенерированный компонент SecondarySmMenu480',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-panel481'] = {
    name: 'SecondarySmPanel481',
    description: 'Автоматически сгенерированный компонент SecondarySmPanel481',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-dialog482'] = {
    name: 'SecondarySmDialog482',
    description: 'Автоматически сгенерированный компонент SecondarySmDialog482',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-toast483'] = {
    name: 'SecondarySmToast483',
    description: 'Автоматически сгенерированный компонент SecondarySmToast483',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-notification484'] = {
    name: 'SecondarySmNotification484',
    description: 'Автоматически сгенерированный компонент SecondarySmNotification484',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-popover485'] = {
    name: 'SecondarySmPopover485',
    description: 'Автоматически сгенерированный компонент SecondarySmPopover485',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-calendar486'] = {
    name: 'SecondarySmCalendar486',
    description: 'Автоматически сгенерированный компонент SecondarySmCalendar486',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-date-picker487'] = {
    name: 'SecondarySmDatePicker487',
    description: 'Автоматически сгенерированный компонент SecondarySmDatePicker487',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-time-picker488'] = {
    name: 'SecondarySmTimePicker488',
    description: 'Автоматически сгенерированный компонент SecondarySmTimePicker488',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-color-picker489'] = {
    name: 'SecondarySmColorPicker489',
    description: 'Автоматически сгенерированный компонент SecondarySmColorPicker489',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-file-upload490'] = {
    name: 'SecondarySmFileUpload490',
    description: 'Автоматически сгенерированный компонент SecondarySmFileUpload490',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-rating491'] = {
    name: 'SecondarySmRating491',
    description: 'Автоматически сгенерированный компонент SecondarySmRating491',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-search492'] = {
    name: 'SecondarySmSearch492',
    description: 'Автоматически сгенерированный компонент SecondarySmSearch492',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-filter493'] = {
    name: 'SecondarySmFilter493',
    description: 'Автоматически сгенерированный компонент SecondarySmFilter493',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-stepper494'] = {
    name: 'SecondarySmStepper494',
    description: 'Автоматически сгенерированный компонент SecondarySmStepper494',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-timeline495'] = {
    name: 'SecondarySmTimeline495',
    description: 'Автоматически сгенерированный компонент SecondarySmTimeline495',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-chart496'] = {
    name: 'SecondarySmChart496',
    description: 'Автоматически сгенерированный компонент SecondarySmChart496',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-grid497'] = {
    name: 'SecondarySmGrid497',
    description: 'Автоматически сгенерированный компонент SecondarySmGrid497',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-layout498'] = {
    name: 'SecondarySmLayout498',
    description: 'Автоматически сгенерированный компонент SecondarySmLayout498',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-secondary-sm-container499'] = {
    name: 'SecondarySmContainer499',
    description: 'Автоматически сгенерированный компонент SecondarySmContainer499',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-button500'] = {
    name: 'SuccessSmButton500',
    description: 'Автоматически сгенерированный компонент SuccessSmButton500',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-input501'] = {
    name: 'SuccessSmInput501',
    description: 'Автоматически сгенерированный компонент SuccessSmInput501',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-card502'] = {
    name: 'SuccessSmCard502',
    description: 'Автоматически сгенерированный компонент SuccessSmCard502',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-modal503'] = {
    name: 'SuccessSmModal503',
    description: 'Автоматически сгенерированный компонент SuccessSmModal503',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-icon504'] = {
    name: 'SuccessSmIcon504',
    description: 'Автоматически сгенерированный компонент SuccessSmIcon504',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-badge505'] = {
    name: 'SuccessSmBadge505',
    description: 'Автоматически сгенерированный компонент SuccessSmBadge505',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-alert506'] = {
    name: 'SuccessSmAlert506',
    description: 'Автоматически сгенерированный компонент SuccessSmAlert506',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-avatar507'] = {
    name: 'SuccessSmAvatar507',
    description: 'Автоматически сгенерированный компонент SuccessSmAvatar507',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-checkbox508'] = {
    name: 'SuccessSmCheckbox508',
    description: 'Автоматически сгенерированный компонент SuccessSmCheckbox508',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-radio509'] = {
    name: 'SuccessSmRadio509',
    description: 'Автоматически сгенерированный компонент SuccessSmRadio509',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-switch510'] = {
    name: 'SuccessSmSwitch510',
    description: 'Автоматически сгенерированный компонент SuccessSmSwitch510',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-slider511'] = {
    name: 'SuccessSmSlider511',
    description: 'Автоматически сгенерированный компонент SuccessSmSlider511',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-progress512'] = {
    name: 'SuccessSmProgress512',
    description: 'Автоматически сгенерированный компонент SuccessSmProgress512',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-tooltip513'] = {
    name: 'SuccessSmTooltip513',
    description: 'Автоматически сгенерированный компонент SuccessSmTooltip513',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-dropdown514'] = {
    name: 'SuccessSmDropdown514',
    description: 'Автоматически сгенерированный компонент SuccessSmDropdown514',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-list515'] = {
    name: 'SuccessSmList515',
    description: 'Автоматически сгенерированный компонент SuccessSmList515',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-table516'] = {
    name: 'SuccessSmTable516',
    description: 'Автоматически сгенерированный компонент SuccessSmTable516',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-tab517'] = {
    name: 'SuccessSmTab517',
    description: 'Автоматически сгенерированный компонент SuccessSmTab517',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-accordion518'] = {
    name: 'SuccessSmAccordion518',
    description: 'Автоматически сгенерированный компонент SuccessSmAccordion518',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-carousel519'] = {
    name: 'SuccessSmCarousel519',
    description: 'Автоматически сгенерированный компонент SuccessSmCarousel519',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-form520'] = {
    name: 'SuccessSmForm520',
    description: 'Автоматически сгенерированный компонент SuccessSmForm520',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-select521'] = {
    name: 'SuccessSmSelect521',
    description: 'Автоматически сгенерированный компонент SuccessSmSelect521',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-textarea522'] = {
    name: 'SuccessSmTextarea522',
    description: 'Автоматически сгенерированный компонент SuccessSmTextarea522',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-spinner523'] = {
    name: 'SuccessSmSpinner523',
    description: 'Автоматически сгенерированный компонент SuccessSmSpinner523',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-breadcrumb524'] = {
    name: 'SuccessSmBreadcrumb524',
    description: 'Автоматически сгенерированный компонент SuccessSmBreadcrumb524',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-pagination525'] = {
    name: 'SuccessSmPagination525',
    description: 'Автоматически сгенерированный компонент SuccessSmPagination525',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-navbar526'] = {
    name: 'SuccessSmNavbar526',
    description: 'Автоматически сгенерированный компонент SuccessSmNavbar526',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-sidebar527'] = {
    name: 'SuccessSmSidebar527',
    description: 'Автоматически сгенерированный компонент SuccessSmSidebar527',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-footer528'] = {
    name: 'SuccessSmFooter528',
    description: 'Автоматически сгенерированный компонент SuccessSmFooter528',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-header529'] = {
    name: 'SuccessSmHeader529',
    description: 'Автоматически сгенерированный компонент SuccessSmHeader529',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-menu530'] = {
    name: 'SuccessSmMenu530',
    description: 'Автоматически сгенерированный компонент SuccessSmMenu530',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-panel531'] = {
    name: 'SuccessSmPanel531',
    description: 'Автоматически сгенерированный компонент SuccessSmPanel531',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-dialog532'] = {
    name: 'SuccessSmDialog532',
    description: 'Автоматически сгенерированный компонент SuccessSmDialog532',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-toast533'] = {
    name: 'SuccessSmToast533',
    description: 'Автоматически сгенерированный компонент SuccessSmToast533',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-notification534'] = {
    name: 'SuccessSmNotification534',
    description: 'Автоматически сгенерированный компонент SuccessSmNotification534',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-popover535'] = {
    name: 'SuccessSmPopover535',
    description: 'Автоматически сгенерированный компонент SuccessSmPopover535',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-calendar536'] = {
    name: 'SuccessSmCalendar536',
    description: 'Автоматически сгенерированный компонент SuccessSmCalendar536',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-date-picker537'] = {
    name: 'SuccessSmDatePicker537',
    description: 'Автоматически сгенерированный компонент SuccessSmDatePicker537',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-time-picker538'] = {
    name: 'SuccessSmTimePicker538',
    description: 'Автоматически сгенерированный компонент SuccessSmTimePicker538',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-color-picker539'] = {
    name: 'SuccessSmColorPicker539',
    description: 'Автоматически сгенерированный компонент SuccessSmColorPicker539',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-file-upload540'] = {
    name: 'SuccessSmFileUpload540',
    description: 'Автоматически сгенерированный компонент SuccessSmFileUpload540',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-rating541'] = {
    name: 'SuccessSmRating541',
    description: 'Автоматически сгенерированный компонент SuccessSmRating541',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-search542'] = {
    name: 'SuccessSmSearch542',
    description: 'Автоматически сгенерированный компонент SuccessSmSearch542',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-filter543'] = {
    name: 'SuccessSmFilter543',
    description: 'Автоматически сгенерированный компонент SuccessSmFilter543',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-stepper544'] = {
    name: 'SuccessSmStepper544',
    description: 'Автоматически сгенерированный компонент SuccessSmStepper544',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-timeline545'] = {
    name: 'SuccessSmTimeline545',
    description: 'Автоматически сгенерированный компонент SuccessSmTimeline545',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-chart546'] = {
    name: 'SuccessSmChart546',
    description: 'Автоматически сгенерированный компонент SuccessSmChart546',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-grid547'] = {
    name: 'SuccessSmGrid547',
    description: 'Автоматически сгенерированный компонент SuccessSmGrid547',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-layout548'] = {
    name: 'SuccessSmLayout548',
    description: 'Автоматически сгенерированный компонент SuccessSmLayout548',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-success-sm-container549'] = {
    name: 'SuccessSmContainer549',
    description: 'Автоматически сгенерированный компонент SuccessSmContainer549',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-button550'] = {
    name: 'WarningSmButton550',
    description: 'Автоматически сгенерированный компонент WarningSmButton550',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-input551'] = {
    name: 'WarningSmInput551',
    description: 'Автоматически сгенерированный компонент WarningSmInput551',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-card552'] = {
    name: 'WarningSmCard552',
    description: 'Автоматически сгенерированный компонент WarningSmCard552',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-modal553'] = {
    name: 'WarningSmModal553',
    description: 'Автоматически сгенерированный компонент WarningSmModal553',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-icon554'] = {
    name: 'WarningSmIcon554',
    description: 'Автоматически сгенерированный компонент WarningSmIcon554',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-badge555'] = {
    name: 'WarningSmBadge555',
    description: 'Автоматически сгенерированный компонент WarningSmBadge555',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-alert556'] = {
    name: 'WarningSmAlert556',
    description: 'Автоматически сгенерированный компонент WarningSmAlert556',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-avatar557'] = {
    name: 'WarningSmAvatar557',
    description: 'Автоматически сгенерированный компонент WarningSmAvatar557',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-checkbox558'] = {
    name: 'WarningSmCheckbox558',
    description: 'Автоматически сгенерированный компонент WarningSmCheckbox558',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-radio559'] = {
    name: 'WarningSmRadio559',
    description: 'Автоматически сгенерированный компонент WarningSmRadio559',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-switch560'] = {
    name: 'WarningSmSwitch560',
    description: 'Автоматически сгенерированный компонент WarningSmSwitch560',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-slider561'] = {
    name: 'WarningSmSlider561',
    description: 'Автоматически сгенерированный компонент WarningSmSlider561',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-progress562'] = {
    name: 'WarningSmProgress562',
    description: 'Автоматически сгенерированный компонент WarningSmProgress562',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-tooltip563'] = {
    name: 'WarningSmTooltip563',
    description: 'Автоматически сгенерированный компонент WarningSmTooltip563',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-dropdown564'] = {
    name: 'WarningSmDropdown564',
    description: 'Автоматически сгенерированный компонент WarningSmDropdown564',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-list565'] = {
    name: 'WarningSmList565',
    description: 'Автоматически сгенерированный компонент WarningSmList565',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-table566'] = {
    name: 'WarningSmTable566',
    description: 'Автоматически сгенерированный компонент WarningSmTable566',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-tab567'] = {
    name: 'WarningSmTab567',
    description: 'Автоматически сгенерированный компонент WarningSmTab567',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-accordion568'] = {
    name: 'WarningSmAccordion568',
    description: 'Автоматически сгенерированный компонент WarningSmAccordion568',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-carousel569'] = {
    name: 'WarningSmCarousel569',
    description: 'Автоматически сгенерированный компонент WarningSmCarousel569',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-form570'] = {
    name: 'WarningSmForm570',
    description: 'Автоматически сгенерированный компонент WarningSmForm570',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-select571'] = {
    name: 'WarningSmSelect571',
    description: 'Автоматически сгенерированный компонент WarningSmSelect571',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-textarea572'] = {
    name: 'WarningSmTextarea572',
    description: 'Автоматически сгенерированный компонент WarningSmTextarea572',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-spinner573'] = {
    name: 'WarningSmSpinner573',
    description: 'Автоматически сгенерированный компонент WarningSmSpinner573',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-breadcrumb574'] = {
    name: 'WarningSmBreadcrumb574',
    description: 'Автоматически сгенерированный компонент WarningSmBreadcrumb574',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-pagination575'] = {
    name: 'WarningSmPagination575',
    description: 'Автоматически сгенерированный компонент WarningSmPagination575',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-navbar576'] = {
    name: 'WarningSmNavbar576',
    description: 'Автоматически сгенерированный компонент WarningSmNavbar576',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-sidebar577'] = {
    name: 'WarningSmSidebar577',
    description: 'Автоматически сгенерированный компонент WarningSmSidebar577',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-footer578'] = {
    name: 'WarningSmFooter578',
    description: 'Автоматически сгенерированный компонент WarningSmFooter578',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-header579'] = {
    name: 'WarningSmHeader579',
    description: 'Автоматически сгенерированный компонент WarningSmHeader579',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-menu580'] = {
    name: 'WarningSmMenu580',
    description: 'Автоматически сгенерированный компонент WarningSmMenu580',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-panel581'] = {
    name: 'WarningSmPanel581',
    description: 'Автоматически сгенерированный компонент WarningSmPanel581',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-dialog582'] = {
    name: 'WarningSmDialog582',
    description: 'Автоматически сгенерированный компонент WarningSmDialog582',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-toast583'] = {
    name: 'WarningSmToast583',
    description: 'Автоматически сгенерированный компонент WarningSmToast583',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-notification584'] = {
    name: 'WarningSmNotification584',
    description: 'Автоматически сгенерированный компонент WarningSmNotification584',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-popover585'] = {
    name: 'WarningSmPopover585',
    description: 'Автоматически сгенерированный компонент WarningSmPopover585',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-calendar586'] = {
    name: 'WarningSmCalendar586',
    description: 'Автоматически сгенерированный компонент WarningSmCalendar586',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-date-picker587'] = {
    name: 'WarningSmDatePicker587',
    description: 'Автоматически сгенерированный компонент WarningSmDatePicker587',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-time-picker588'] = {
    name: 'WarningSmTimePicker588',
    description: 'Автоматически сгенерированный компонент WarningSmTimePicker588',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-color-picker589'] = {
    name: 'WarningSmColorPicker589',
    description: 'Автоматически сгенерированный компонент WarningSmColorPicker589',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-file-upload590'] = {
    name: 'WarningSmFileUpload590',
    description: 'Автоматически сгенерированный компонент WarningSmFileUpload590',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-rating591'] = {
    name: 'WarningSmRating591',
    description: 'Автоматически сгенерированный компонент WarningSmRating591',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-search592'] = {
    name: 'WarningSmSearch592',
    description: 'Автоматически сгенерированный компонент WarningSmSearch592',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-filter593'] = {
    name: 'WarningSmFilter593',
    description: 'Автоматически сгенерированный компонент WarningSmFilter593',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-stepper594'] = {
    name: 'WarningSmStepper594',
    description: 'Автоматически сгенерированный компонент WarningSmStepper594',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-timeline595'] = {
    name: 'WarningSmTimeline595',
    description: 'Автоматически сгенерированный компонент WarningSmTimeline595',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-chart596'] = {
    name: 'WarningSmChart596',
    description: 'Автоматически сгенерированный компонент WarningSmChart596',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-grid597'] = {
    name: 'WarningSmGrid597',
    description: 'Автоматически сгенерированный компонент WarningSmGrid597',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-layout598'] = {
    name: 'WarningSmLayout598',
    description: 'Автоматически сгенерированный компонент WarningSmLayout598',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-warning-sm-container599'] = {
    name: 'WarningSmContainer599',
    description: 'Автоматически сгенерированный компонент WarningSmContainer599',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-button600'] = {
    name: 'DangerSmButton600',
    description: 'Автоматически сгенерированный компонент DangerSmButton600',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-input601'] = {
    name: 'DangerSmInput601',
    description: 'Автоматически сгенерированный компонент DangerSmInput601',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-card602'] = {
    name: 'DangerSmCard602',
    description: 'Автоматически сгенерированный компонент DangerSmCard602',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-modal603'] = {
    name: 'DangerSmModal603',
    description: 'Автоматически сгенерированный компонент DangerSmModal603',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-icon604'] = {
    name: 'DangerSmIcon604',
    description: 'Автоматически сгенерированный компонент DangerSmIcon604',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-badge605'] = {
    name: 'DangerSmBadge605',
    description: 'Автоматически сгенерированный компонент DangerSmBadge605',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-alert606'] = {
    name: 'DangerSmAlert606',
    description: 'Автоматически сгенерированный компонент DangerSmAlert606',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-avatar607'] = {
    name: 'DangerSmAvatar607',
    description: 'Автоматически сгенерированный компонент DangerSmAvatar607',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-checkbox608'] = {
    name: 'DangerSmCheckbox608',
    description: 'Автоматически сгенерированный компонент DangerSmCheckbox608',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-radio609'] = {
    name: 'DangerSmRadio609',
    description: 'Автоматически сгенерированный компонент DangerSmRadio609',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-switch610'] = {
    name: 'DangerSmSwitch610',
    description: 'Автоматически сгенерированный компонент DangerSmSwitch610',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-slider611'] = {
    name: 'DangerSmSlider611',
    description: 'Автоматически сгенерированный компонент DangerSmSlider611',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-progress612'] = {
    name: 'DangerSmProgress612',
    description: 'Автоматически сгенерированный компонент DangerSmProgress612',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-tooltip613'] = {
    name: 'DangerSmTooltip613',
    description: 'Автоматически сгенерированный компонент DangerSmTooltip613',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-dropdown614'] = {
    name: 'DangerSmDropdown614',
    description: 'Автоматически сгенерированный компонент DangerSmDropdown614',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-list615'] = {
    name: 'DangerSmList615',
    description: 'Автоматически сгенерированный компонент DangerSmList615',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-table616'] = {
    name: 'DangerSmTable616',
    description: 'Автоматически сгенерированный компонент DangerSmTable616',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-tab617'] = {
    name: 'DangerSmTab617',
    description: 'Автоматически сгенерированный компонент DangerSmTab617',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-accordion618'] = {
    name: 'DangerSmAccordion618',
    description: 'Автоматически сгенерированный компонент DangerSmAccordion618',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-carousel619'] = {
    name: 'DangerSmCarousel619',
    description: 'Автоматически сгенерированный компонент DangerSmCarousel619',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-form620'] = {
    name: 'DangerSmForm620',
    description: 'Автоматически сгенерированный компонент DangerSmForm620',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-select621'] = {
    name: 'DangerSmSelect621',
    description: 'Автоматически сгенерированный компонент DangerSmSelect621',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-textarea622'] = {
    name: 'DangerSmTextarea622',
    description: 'Автоматически сгенерированный компонент DangerSmTextarea622',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-spinner623'] = {
    name: 'DangerSmSpinner623',
    description: 'Автоматически сгенерированный компонент DangerSmSpinner623',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-breadcrumb624'] = {
    name: 'DangerSmBreadcrumb624',
    description: 'Автоматически сгенерированный компонент DangerSmBreadcrumb624',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-pagination625'] = {
    name: 'DangerSmPagination625',
    description: 'Автоматически сгенерированный компонент DangerSmPagination625',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-navbar626'] = {
    name: 'DangerSmNavbar626',
    description: 'Автоматически сгенерированный компонент DangerSmNavbar626',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-sidebar627'] = {
    name: 'DangerSmSidebar627',
    description: 'Автоматически сгенерированный компонент DangerSmSidebar627',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-footer628'] = {
    name: 'DangerSmFooter628',
    description: 'Автоматически сгенерированный компонент DangerSmFooter628',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-header629'] = {
    name: 'DangerSmHeader629',
    description: 'Автоматически сгенерированный компонент DangerSmHeader629',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-menu630'] = {
    name: 'DangerSmMenu630',
    description: 'Автоматически сгенерированный компонент DangerSmMenu630',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-panel631'] = {
    name: 'DangerSmPanel631',
    description: 'Автоматически сгенерированный компонент DangerSmPanel631',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-dialog632'] = {
    name: 'DangerSmDialog632',
    description: 'Автоматически сгенерированный компонент DangerSmDialog632',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-toast633'] = {
    name: 'DangerSmToast633',
    description: 'Автоматически сгенерированный компонент DangerSmToast633',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-notification634'] = {
    name: 'DangerSmNotification634',
    description: 'Автоматически сгенерированный компонент DangerSmNotification634',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-popover635'] = {
    name: 'DangerSmPopover635',
    description: 'Автоматически сгенерированный компонент DangerSmPopover635',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-calendar636'] = {
    name: 'DangerSmCalendar636',
    description: 'Автоматически сгенерированный компонент DangerSmCalendar636',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-date-picker637'] = {
    name: 'DangerSmDatePicker637',
    description: 'Автоматически сгенерированный компонент DangerSmDatePicker637',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-time-picker638'] = {
    name: 'DangerSmTimePicker638',
    description: 'Автоматически сгенерированный компонент DangerSmTimePicker638',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-color-picker639'] = {
    name: 'DangerSmColorPicker639',
    description: 'Автоматически сгенерированный компонент DangerSmColorPicker639',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-file-upload640'] = {
    name: 'DangerSmFileUpload640',
    description: 'Автоматически сгенерированный компонент DangerSmFileUpload640',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-rating641'] = {
    name: 'DangerSmRating641',
    description: 'Автоматически сгенерированный компонент DangerSmRating641',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-search642'] = {
    name: 'DangerSmSearch642',
    description: 'Автоматически сгенерированный компонент DangerSmSearch642',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-filter643'] = {
    name: 'DangerSmFilter643',
    description: 'Автоматически сгенерированный компонент DangerSmFilter643',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-stepper644'] = {
    name: 'DangerSmStepper644',
    description: 'Автоматически сгенерированный компонент DangerSmStepper644',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-timeline645'] = {
    name: 'DangerSmTimeline645',
    description: 'Автоматически сгенерированный компонент DangerSmTimeline645',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-chart646'] = {
    name: 'DangerSmChart646',
    description: 'Автоматически сгенерированный компонент DangerSmChart646',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-grid647'] = {
    name: 'DangerSmGrid647',
    description: 'Автоматически сгенерированный компонент DangerSmGrid647',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-layout648'] = {
    name: 'DangerSmLayout648',
    description: 'Автоматически сгенерированный компонент DangerSmLayout648',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-danger-sm-container649'] = {
    name: 'DangerSmContainer649',
    description: 'Автоматически сгенерированный компонент DangerSmContainer649',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-button650'] = {
    name: 'InfoSmButton650',
    description: 'Автоматически сгенерированный компонент InfoSmButton650',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-input651'] = {
    name: 'InfoSmInput651',
    description: 'Автоматически сгенерированный компонент InfoSmInput651',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-card652'] = {
    name: 'InfoSmCard652',
    description: 'Автоматически сгенерированный компонент InfoSmCard652',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-modal653'] = {
    name: 'InfoSmModal653',
    description: 'Автоматически сгенерированный компонент InfoSmModal653',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-icon654'] = {
    name: 'InfoSmIcon654',
    description: 'Автоматически сгенерированный компонент InfoSmIcon654',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-badge655'] = {
    name: 'InfoSmBadge655',
    description: 'Автоматически сгенерированный компонент InfoSmBadge655',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-alert656'] = {
    name: 'InfoSmAlert656',
    description: 'Автоматически сгенерированный компонент InfoSmAlert656',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-avatar657'] = {
    name: 'InfoSmAvatar657',
    description: 'Автоматически сгенерированный компонент InfoSmAvatar657',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-checkbox658'] = {
    name: 'InfoSmCheckbox658',
    description: 'Автоматически сгенерированный компонент InfoSmCheckbox658',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-radio659'] = {
    name: 'InfoSmRadio659',
    description: 'Автоматически сгенерированный компонент InfoSmRadio659',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-switch660'] = {
    name: 'InfoSmSwitch660',
    description: 'Автоматически сгенерированный компонент InfoSmSwitch660',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-slider661'] = {
    name: 'InfoSmSlider661',
    description: 'Автоматически сгенерированный компонент InfoSmSlider661',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-progress662'] = {
    name: 'InfoSmProgress662',
    description: 'Автоматически сгенерированный компонент InfoSmProgress662',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-tooltip663'] = {
    name: 'InfoSmTooltip663',
    description: 'Автоматически сгенерированный компонент InfoSmTooltip663',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-dropdown664'] = {
    name: 'InfoSmDropdown664',
    description: 'Автоматически сгенерированный компонент InfoSmDropdown664',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-list665'] = {
    name: 'InfoSmList665',
    description: 'Автоматически сгенерированный компонент InfoSmList665',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-table666'] = {
    name: 'InfoSmTable666',
    description: 'Автоматически сгенерированный компонент InfoSmTable666',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-tab667'] = {
    name: 'InfoSmTab667',
    description: 'Автоматически сгенерированный компонент InfoSmTab667',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-accordion668'] = {
    name: 'InfoSmAccordion668',
    description: 'Автоматически сгенерированный компонент InfoSmAccordion668',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-carousel669'] = {
    name: 'InfoSmCarousel669',
    description: 'Автоматически сгенерированный компонент InfoSmCarousel669',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-form670'] = {
    name: 'InfoSmForm670',
    description: 'Автоматически сгенерированный компонент InfoSmForm670',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-select671'] = {
    name: 'InfoSmSelect671',
    description: 'Автоматически сгенерированный компонент InfoSmSelect671',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-textarea672'] = {
    name: 'InfoSmTextarea672',
    description: 'Автоматически сгенерированный компонент InfoSmTextarea672',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-spinner673'] = {
    name: 'InfoSmSpinner673',
    description: 'Автоматически сгенерированный компонент InfoSmSpinner673',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-breadcrumb674'] = {
    name: 'InfoSmBreadcrumb674',
    description: 'Автоматически сгенерированный компонент InfoSmBreadcrumb674',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-pagination675'] = {
    name: 'InfoSmPagination675',
    description: 'Автоматически сгенерированный компонент InfoSmPagination675',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-navbar676'] = {
    name: 'InfoSmNavbar676',
    description: 'Автоматически сгенерированный компонент InfoSmNavbar676',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-sidebar677'] = {
    name: 'InfoSmSidebar677',
    description: 'Автоматически сгенерированный компонент InfoSmSidebar677',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-footer678'] = {
    name: 'InfoSmFooter678',
    description: 'Автоматически сгенерированный компонент InfoSmFooter678',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-header679'] = {
    name: 'InfoSmHeader679',
    description: 'Автоматически сгенерированный компонент InfoSmHeader679',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-menu680'] = {
    name: 'InfoSmMenu680',
    description: 'Автоматически сгенерированный компонент InfoSmMenu680',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-panel681'] = {
    name: 'InfoSmPanel681',
    description: 'Автоматически сгенерированный компонент InfoSmPanel681',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-dialog682'] = {
    name: 'InfoSmDialog682',
    description: 'Автоматически сгенерированный компонент InfoSmDialog682',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-toast683'] = {
    name: 'InfoSmToast683',
    description: 'Автоматически сгенерированный компонент InfoSmToast683',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-notification684'] = {
    name: 'InfoSmNotification684',
    description: 'Автоматически сгенерированный компонент InfoSmNotification684',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-popover685'] = {
    name: 'InfoSmPopover685',
    description: 'Автоматически сгенерированный компонент InfoSmPopover685',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-calendar686'] = {
    name: 'InfoSmCalendar686',
    description: 'Автоматически сгенерированный компонент InfoSmCalendar686',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-date-picker687'] = {
    name: 'InfoSmDatePicker687',
    description: 'Автоматически сгенерированный компонент InfoSmDatePicker687',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-time-picker688'] = {
    name: 'InfoSmTimePicker688',
    description: 'Автоматически сгенерированный компонент InfoSmTimePicker688',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-color-picker689'] = {
    name: 'InfoSmColorPicker689',
    description: 'Автоматически сгенерированный компонент InfoSmColorPicker689',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-file-upload690'] = {
    name: 'InfoSmFileUpload690',
    description: 'Автоматически сгенерированный компонент InfoSmFileUpload690',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-rating691'] = {
    name: 'InfoSmRating691',
    description: 'Автоматически сгенерированный компонент InfoSmRating691',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-search692'] = {
    name: 'InfoSmSearch692',
    description: 'Автоматически сгенерированный компонент InfoSmSearch692',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-filter693'] = {
    name: 'InfoSmFilter693',
    description: 'Автоматически сгенерированный компонент InfoSmFilter693',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-stepper694'] = {
    name: 'InfoSmStepper694',
    description: 'Автоматически сгенерированный компонент InfoSmStepper694',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-timeline695'] = {
    name: 'InfoSmTimeline695',
    description: 'Автоматически сгенерированный компонент InfoSmTimeline695',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-chart696'] = {
    name: 'InfoSmChart696',
    description: 'Автоматически сгенерированный компонент InfoSmChart696',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-grid697'] = {
    name: 'InfoSmGrid697',
    description: 'Автоматически сгенерированный компонент InfoSmGrid697',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-layout698'] = {
    name: 'InfoSmLayout698',
    description: 'Автоматически сгенерированный компонент InfoSmLayout698',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-info-sm-container699'] = {
    name: 'InfoSmContainer699',
    description: 'Автоматически сгенерированный компонент InfoSmContainer699',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-button700'] = {
    name: 'LightSmButton700',
    description: 'Автоматически сгенерированный компонент LightSmButton700',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-input701'] = {
    name: 'LightSmInput701',
    description: 'Автоматически сгенерированный компонент LightSmInput701',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-card702'] = {
    name: 'LightSmCard702',
    description: 'Автоматически сгенерированный компонент LightSmCard702',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-modal703'] = {
    name: 'LightSmModal703',
    description: 'Автоматически сгенерированный компонент LightSmModal703',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-icon704'] = {
    name: 'LightSmIcon704',
    description: 'Автоматически сгенерированный компонент LightSmIcon704',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-badge705'] = {
    name: 'LightSmBadge705',
    description: 'Автоматически сгенерированный компонент LightSmBadge705',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-alert706'] = {
    name: 'LightSmAlert706',
    description: 'Автоматически сгенерированный компонент LightSmAlert706',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-avatar707'] = {
    name: 'LightSmAvatar707',
    description: 'Автоматически сгенерированный компонент LightSmAvatar707',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-checkbox708'] = {
    name: 'LightSmCheckbox708',
    description: 'Автоматически сгенерированный компонент LightSmCheckbox708',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-radio709'] = {
    name: 'LightSmRadio709',
    description: 'Автоматически сгенерированный компонент LightSmRadio709',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-switch710'] = {
    name: 'LightSmSwitch710',
    description: 'Автоматически сгенерированный компонент LightSmSwitch710',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-slider711'] = {
    name: 'LightSmSlider711',
    description: 'Автоматически сгенерированный компонент LightSmSlider711',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-progress712'] = {
    name: 'LightSmProgress712',
    description: 'Автоматически сгенерированный компонент LightSmProgress712',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-tooltip713'] = {
    name: 'LightSmTooltip713',
    description: 'Автоматически сгенерированный компонент LightSmTooltip713',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-dropdown714'] = {
    name: 'LightSmDropdown714',
    description: 'Автоматически сгенерированный компонент LightSmDropdown714',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-list715'] = {
    name: 'LightSmList715',
    description: 'Автоматически сгенерированный компонент LightSmList715',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-table716'] = {
    name: 'LightSmTable716',
    description: 'Автоматически сгенерированный компонент LightSmTable716',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-tab717'] = {
    name: 'LightSmTab717',
    description: 'Автоматически сгенерированный компонент LightSmTab717',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-accordion718'] = {
    name: 'LightSmAccordion718',
    description: 'Автоматически сгенерированный компонент LightSmAccordion718',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-carousel719'] = {
    name: 'LightSmCarousel719',
    description: 'Автоматически сгенерированный компонент LightSmCarousel719',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-form720'] = {
    name: 'LightSmForm720',
    description: 'Автоматически сгенерированный компонент LightSmForm720',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-select721'] = {
    name: 'LightSmSelect721',
    description: 'Автоматически сгенерированный компонент LightSmSelect721',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-textarea722'] = {
    name: 'LightSmTextarea722',
    description: 'Автоматически сгенерированный компонент LightSmTextarea722',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-spinner723'] = {
    name: 'LightSmSpinner723',
    description: 'Автоматически сгенерированный компонент LightSmSpinner723',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-breadcrumb724'] = {
    name: 'LightSmBreadcrumb724',
    description: 'Автоматически сгенерированный компонент LightSmBreadcrumb724',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-pagination725'] = {
    name: 'LightSmPagination725',
    description: 'Автоматически сгенерированный компонент LightSmPagination725',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-navbar726'] = {
    name: 'LightSmNavbar726',
    description: 'Автоматически сгенерированный компонент LightSmNavbar726',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-sidebar727'] = {
    name: 'LightSmSidebar727',
    description: 'Автоматически сгенерированный компонент LightSmSidebar727',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-footer728'] = {
    name: 'LightSmFooter728',
    description: 'Автоматически сгенерированный компонент LightSmFooter728',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-header729'] = {
    name: 'LightSmHeader729',
    description: 'Автоматически сгенерированный компонент LightSmHeader729',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-menu730'] = {
    name: 'LightSmMenu730',
    description: 'Автоматически сгенерированный компонент LightSmMenu730',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-panel731'] = {
    name: 'LightSmPanel731',
    description: 'Автоматически сгенерированный компонент LightSmPanel731',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-dialog732'] = {
    name: 'LightSmDialog732',
    description: 'Автоматически сгенерированный компонент LightSmDialog732',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-toast733'] = {
    name: 'LightSmToast733',
    description: 'Автоматически сгенерированный компонент LightSmToast733',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-notification734'] = {
    name: 'LightSmNotification734',
    description: 'Автоматически сгенерированный компонент LightSmNotification734',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-popover735'] = {
    name: 'LightSmPopover735',
    description: 'Автоматически сгенерированный компонент LightSmPopover735',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-calendar736'] = {
    name: 'LightSmCalendar736',
    description: 'Автоматически сгенерированный компонент LightSmCalendar736',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-date-picker737'] = {
    name: 'LightSmDatePicker737',
    description: 'Автоматически сгенерированный компонент LightSmDatePicker737',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-time-picker738'] = {
    name: 'LightSmTimePicker738',
    description: 'Автоматически сгенерированный компонент LightSmTimePicker738',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-color-picker739'] = {
    name: 'LightSmColorPicker739',
    description: 'Автоматически сгенерированный компонент LightSmColorPicker739',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-file-upload740'] = {
    name: 'LightSmFileUpload740',
    description: 'Автоматически сгенерированный компонент LightSmFileUpload740',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-rating741'] = {
    name: 'LightSmRating741',
    description: 'Автоматически сгенерированный компонент LightSmRating741',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-search742'] = {
    name: 'LightSmSearch742',
    description: 'Автоматически сгенерированный компонент LightSmSearch742',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-filter743'] = {
    name: 'LightSmFilter743',
    description: 'Автоматически сгенерированный компонент LightSmFilter743',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-stepper744'] = {
    name: 'LightSmStepper744',
    description: 'Автоматически сгенерированный компонент LightSmStepper744',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-timeline745'] = {
    name: 'LightSmTimeline745',
    description: 'Автоматически сгенерированный компонент LightSmTimeline745',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-chart746'] = {
    name: 'LightSmChart746',
    description: 'Автоматически сгенерированный компонент LightSmChart746',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-grid747'] = {
    name: 'LightSmGrid747',
    description: 'Автоматически сгенерированный компонент LightSmGrid747',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-layout748'] = {
    name: 'LightSmLayout748',
    description: 'Автоматически сгенерированный компонент LightSmLayout748',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-light-sm-container749'] = {
    name: 'LightSmContainer749',
    description: 'Автоматически сгенерированный компонент LightSmContainer749',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };
  components['ce-dark-sm-button750'] = {
    name: 'DarkSmButton750',
    description: 'Автоматически сгенерированный компонент DarkSmButton750',
    props: {
      variant: ['default', 'outlined', 'filled'],
      size: ['sm', 'md', 'lg'],
      disabled: 'boolean',
      showActions: 'boolean',
      customColor: 'string'
    },
    events: ['click', 'secondary']
  };

  return components;
}

// Получаем список всех зарегистрированных компонентов
export function getAllComponentNames() {
  return registeredComponents;
}

// Объявляем типы для веб-компонентов для TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ce-base-button': {
        variant?: 'primary' | 'secondary' | 'danger'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        onClick?: (event: MouseEvent) => void
      }
      'ce-input1': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-card2': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-modal3': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-icon4': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-badge5': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-alert6': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-avatar7': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-checkbox8': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-radio9': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-switch10': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-slider11': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-progress12': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-tooltip13': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dropdown14': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-list15': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-table16': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-tab17': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-accordion18': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-carousel19': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-form20': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-select21': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-textarea22': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-spinner23': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-breadcrumb24': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-pagination25': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-navbar26': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-sidebar27': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-footer28': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-header29': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-menu30': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-panel31': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dialog32': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-toast33': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-notification34': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-popover35': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-calendar36': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-date-picker37': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-time-picker38': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-color-picker39': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-file-upload40': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-rating41': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-search42': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-filter43': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-stepper44': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-timeline45': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-chart46': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-grid47': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-layout48': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-container49': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-button50': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-input51': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-card52': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-modal53': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-icon54': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-badge55': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-alert56': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-avatar57': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-checkbox58': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-radio59': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-switch60': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-slider61': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-progress62': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-tooltip63': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-dropdown64': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-list65': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-table66': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-tab67': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-accordion68': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-carousel69': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-form70': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-select71': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-textarea72': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-spinner73': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-breadcrumb74': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-pagination75': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-navbar76': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sidebar77': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-footer78': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-header79': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-menu80': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-panel81': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-dialog82': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-toast83': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-notification84': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-popover85': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-calendar86': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-date-picker87': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-time-picker88': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-color-picker89': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-file-upload90': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-rating91': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-search92': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-filter93': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-stepper94': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-timeline95': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-chart96': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-grid97': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-layout98': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-container99': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-button100': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-input101': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-card102': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-modal103': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-icon104': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-badge105': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-alert106': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-avatar107': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-checkbox108': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-radio109': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-switch110': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-slider111': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-progress112': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-tooltip113': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-dropdown114': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-list115': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-table116': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-tab117': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-accordion118': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-carousel119': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-form120': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-select121': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-textarea122': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-spinner123': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-breadcrumb124': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-pagination125': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-navbar126': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sidebar127': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-footer128': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-header129': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-menu130': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-panel131': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-dialog132': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-toast133': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-notification134': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-popover135': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-calendar136': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-date-picker137': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-time-picker138': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-color-picker139': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-file-upload140': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-rating141': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-search142': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-filter143': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-stepper144': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-timeline145': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-chart146': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-grid147': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-layout148': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-container149': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-button150': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-input151': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-card152': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-modal153': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-icon154': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-badge155': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-alert156': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-avatar157': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-checkbox158': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-radio159': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-switch160': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-slider161': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-progress162': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-tooltip163': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-dropdown164': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-list165': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-table166': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-tab167': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-accordion168': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-carousel169': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-form170': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-select171': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-textarea172': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-spinner173': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-breadcrumb174': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-pagination175': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-navbar176': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-sidebar177': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-footer178': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-header179': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-menu180': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-panel181': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-dialog182': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-toast183': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-notification184': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-popover185': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-calendar186': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-date-picker187': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-time-picker188': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-color-picker189': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-file-upload190': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-rating191': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-search192': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-filter193': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-stepper194': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-timeline195': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-chart196': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-grid197': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-layout198': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-container199': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-button200': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-input201': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-card202': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-modal203': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-icon204': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-badge205': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-alert206': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-avatar207': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-checkbox208': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-radio209': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-switch210': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-slider211': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-progress212': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-tooltip213': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-dropdown214': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-list215': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-table216': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-tab217': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-accordion218': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-carousel219': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-form220': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-select221': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-textarea222': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-spinner223': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-breadcrumb224': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-pagination225': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-navbar226': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-sidebar227': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-footer228': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-header229': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-menu230': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-panel231': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-dialog232': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-toast233': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-notification234': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-popover235': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-calendar236': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-date-picker237': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-time-picker238': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-color-picker239': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-file-upload240': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-rating241': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-search242': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-filter243': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-stepper244': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-timeline245': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-chart246': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-grid247': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-layout248': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-container249': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-button250': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-input251': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-card252': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-modal253': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-icon254': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-badge255': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-alert256': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-avatar257': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-checkbox258': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-radio259': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-switch260': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-slider261': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-progress262': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-tooltip263': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-dropdown264': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-list265': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-table266': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-tab267': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-accordion268': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-carousel269': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-form270': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-select271': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-textarea272': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-spinner273': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-breadcrumb274': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-pagination275': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-navbar276': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-sidebar277': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-footer278': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-header279': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-menu280': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-panel281': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-dialog282': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-toast283': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-notification284': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-popover285': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-calendar286': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-date-picker287': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-time-picker288': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-color-picker289': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-file-upload290': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-rating291': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-search292': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-filter293': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-stepper294': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-timeline295': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-chart296': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-grid297': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-layout298': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-container299': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-xs-button300': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-input301': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-card302': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-modal303': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-icon304': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-badge305': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-alert306': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-avatar307': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-checkbox308': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-radio309': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-switch310': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-slider311': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-progress312': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-tooltip313': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-dropdown314': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-list315': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-table316': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-tab317': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-accordion318': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-carousel319': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-form320': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-select321': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-textarea322': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-spinner323': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-breadcrumb324': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-pagination325': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-navbar326': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-sidebar327': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-footer328': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-header329': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-menu330': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-panel331': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-dialog332': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-toast333': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-notification334': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-popover335': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-calendar336': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-date-picker337': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-time-picker338': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-color-picker339': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-file-upload340': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-rating341': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-search342': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-filter343': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-stepper344': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-timeline345': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-chart346': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-grid347': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-layout348': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-xs-container349': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-button350': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-input351': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-card352': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-modal353': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-icon354': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-badge355': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-alert356': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-avatar357': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-checkbox358': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-radio359': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-switch360': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-slider361': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-progress362': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-tooltip363': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-dropdown364': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-list365': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-table366': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-tab367': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-accordion368': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-carousel369': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-form370': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-select371': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-textarea372': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-spinner373': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-breadcrumb374': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-pagination375': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-navbar376': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-sidebar377': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-footer378': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-header379': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-menu380': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-panel381': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-dialog382': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-toast383': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-notification384': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-popover385': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-calendar386': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-date-picker387': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-time-picker388': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-color-picker389': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-file-upload390': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-rating391': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-search392': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-filter393': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-stepper394': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-timeline395': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-chart396': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-grid397': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-layout398': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-xs-container399': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-button400': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-input401': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-card402': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-modal403': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-icon404': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-badge405': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-alert406': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-avatar407': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-checkbox408': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-radio409': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-switch410': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-slider411': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-progress412': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-tooltip413': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-dropdown414': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-list415': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-table416': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-tab417': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-accordion418': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-carousel419': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-form420': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-select421': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-textarea422': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-spinner423': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-breadcrumb424': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-pagination425': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-navbar426': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-sidebar427': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-footer428': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-header429': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-menu430': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-panel431': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-dialog432': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-toast433': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-notification434': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-popover435': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-calendar436': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-date-picker437': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-time-picker438': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-color-picker439': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-file-upload440': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-rating441': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-search442': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-filter443': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-stepper444': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-timeline445': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-chart446': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-grid447': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-layout448': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-primary-sm-container449': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-button450': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-input451': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-card452': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-modal453': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-icon454': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-badge455': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-alert456': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-avatar457': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-checkbox458': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-radio459': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-switch460': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-slider461': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-progress462': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-tooltip463': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-dropdown464': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-list465': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-table466': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-tab467': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-accordion468': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-carousel469': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-form470': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-select471': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-textarea472': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-spinner473': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-breadcrumb474': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-pagination475': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-navbar476': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-sidebar477': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-footer478': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-header479': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-menu480': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-panel481': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-dialog482': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-toast483': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-notification484': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-popover485': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-calendar486': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-date-picker487': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-time-picker488': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-color-picker489': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-file-upload490': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-rating491': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-search492': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-filter493': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-stepper494': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-timeline495': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-chart496': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-grid497': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-layout498': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-secondary-sm-container499': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-button500': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-input501': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-card502': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-modal503': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-icon504': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-badge505': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-alert506': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-avatar507': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-checkbox508': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-radio509': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-switch510': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-slider511': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-progress512': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-tooltip513': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-dropdown514': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-list515': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-table516': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-tab517': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-accordion518': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-carousel519': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-form520': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-select521': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-textarea522': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-spinner523': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-breadcrumb524': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-pagination525': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-navbar526': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-sidebar527': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-footer528': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-header529': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-menu530': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-panel531': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-dialog532': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-toast533': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-notification534': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-popover535': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-calendar536': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-date-picker537': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-time-picker538': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-color-picker539': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-file-upload540': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-rating541': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-search542': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-filter543': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-stepper544': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-timeline545': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-chart546': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-grid547': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-layout548': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-success-sm-container549': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-button550': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-input551': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-card552': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-modal553': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-icon554': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-badge555': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-alert556': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-avatar557': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-checkbox558': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-radio559': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-switch560': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-slider561': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-progress562': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-tooltip563': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-dropdown564': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-list565': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-table566': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-tab567': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-accordion568': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-carousel569': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-form570': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-select571': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-textarea572': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-spinner573': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-breadcrumb574': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-pagination575': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-navbar576': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-sidebar577': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-footer578': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-header579': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-menu580': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-panel581': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-dialog582': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-toast583': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-notification584': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-popover585': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-calendar586': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-date-picker587': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-time-picker588': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-color-picker589': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-file-upload590': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-rating591': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-search592': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-filter593': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-stepper594': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-timeline595': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-chart596': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-grid597': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-layout598': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-warning-sm-container599': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-button600': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-input601': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-card602': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-modal603': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-icon604': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-badge605': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-alert606': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-avatar607': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-checkbox608': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-radio609': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-switch610': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-slider611': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-progress612': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-tooltip613': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-dropdown614': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-list615': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-table616': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-tab617': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-accordion618': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-carousel619': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-form620': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-select621': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-textarea622': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-spinner623': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-breadcrumb624': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-pagination625': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-navbar626': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-sidebar627': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-footer628': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-header629': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-menu630': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-panel631': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-dialog632': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-toast633': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-notification634': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-popover635': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-calendar636': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-date-picker637': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-time-picker638': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-color-picker639': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-file-upload640': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-rating641': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-search642': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-filter643': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-stepper644': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-timeline645': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-chart646': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-grid647': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-layout648': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-danger-sm-container649': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-button650': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-input651': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-card652': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-modal653': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-icon654': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-badge655': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-alert656': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-avatar657': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-checkbox658': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-radio659': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-switch660': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-slider661': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-progress662': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-tooltip663': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-dropdown664': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-list665': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-table666': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-tab667': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-accordion668': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-carousel669': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-form670': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-select671': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-textarea672': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-spinner673': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-breadcrumb674': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-pagination675': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-navbar676': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-sidebar677': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-footer678': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-header679': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-menu680': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-panel681': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-dialog682': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-toast683': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-notification684': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-popover685': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-calendar686': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-date-picker687': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-time-picker688': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-color-picker689': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-file-upload690': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-rating691': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-search692': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-filter693': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-stepper694': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-timeline695': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-chart696': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-grid697': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-layout698': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-info-sm-container699': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-button700': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-input701': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-card702': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-modal703': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-icon704': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-badge705': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-alert706': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-avatar707': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-checkbox708': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-radio709': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-switch710': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-slider711': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-progress712': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-tooltip713': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-dropdown714': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-list715': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-table716': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-tab717': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-accordion718': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-carousel719': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-form720': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-select721': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-textarea722': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-spinner723': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-breadcrumb724': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-pagination725': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-navbar726': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-sidebar727': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-footer728': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-header729': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-menu730': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-panel731': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-dialog732': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-toast733': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-notification734': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-popover735': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-calendar736': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-date-picker737': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-time-picker738': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-color-picker739': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-file-upload740': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-rating741': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-search742': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-filter743': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-stepper744': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-timeline745': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-chart746': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-grid747': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-layout748': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-light-sm-container749': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
      'ce-dark-sm-button750': {
        variant?: 'default' | 'outlined' | 'filled'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        showActions?: boolean
        customColor?: string
        onClick?: (event: MouseEvent) => void
        onSecondary?: (event: MouseEvent) => void
      }
    }
  }
}
