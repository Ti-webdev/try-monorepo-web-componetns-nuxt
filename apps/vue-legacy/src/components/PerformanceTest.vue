<template>
  <div class="performance-test">
    <div class="header">
      <h1>Тест производительности: 750 Веб-компонентов</h1>
      <div class="stats">
        <div class="stat">
          <span class="label">Всего компонентов:</span>
          <span class="value">{{ totalComponents }}</span>
        </div>
        <div class="stat">
          <span class="label">Время рендера:</span>
          <span class="value">{{ renderTime }}ms</span>
        </div>
        <div class="stat">
          <span class="label">FPS:</span>
          <span class="value">{{ fps }}</span>
        </div>
      </div>
      <div class="controls">
        <button @click="startTest" :disabled="isRunning" class="test-btn">
          {{ isRunning ? 'Тестирование...' : 'Запустить тест' }}
        </button>
        <button @click="toggleComponents" class="toggle-btn">
          {{ showComponents ? 'Скрыть компоненты' : 'Показать компоненты' }}
        </button>
      </div>
    </div>

    <div v-if="showComponents" class="components-grid">
      <ce-input1
        key="0"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('Input1', $event)"
        @secondary="handleSecondaryClick('Input1', $event)"
      >
        Компонент 1
      </ce-input1>
      <ce-card2
        key="1"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('Card2', $event)"
        @secondary="handleSecondaryClick('Card2', $event)"
      >
        Компонент 2
      </ce-card2>
      <ce-modal3
        key="2"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('Modal3', $event)"
        @secondary="handleSecondaryClick('Modal3', $event)"
      >
        Компонент 3
      </ce-modal3>
      <ce-icon4
        key="3"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('Icon4', $event)"
        @secondary="handleSecondaryClick('Icon4', $event)"
      >
        Компонент 4
      </ce-icon4>
      <ce-badge5
        key="4"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('Badge5', $event)"
        @secondary="handleSecondaryClick('Badge5', $event)"
      >
        Компонент 5
      </ce-badge5>
      <ce-alert6
        key="5"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('Alert6', $event)"
        @secondary="handleSecondaryClick('Alert6', $event)"
      >
        Компонент 6
      </ce-alert6>
      <ce-avatar7
        key="6"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('Avatar7', $event)"
        @secondary="handleSecondaryClick('Avatar7', $event)"
      >
        Компонент 7
      </ce-avatar7>
      <ce-checkbox8
        key="7"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('Checkbox8', $event)"
        @secondary="handleSecondaryClick('Checkbox8', $event)"
      >
        Компонент 8
      </ce-checkbox8>
      <ce-radio9
        key="8"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('Radio9', $event)"
        @secondary="handleSecondaryClick('Radio9', $event)"
      >
        Компонент 9
      </ce-radio9>
      <ce-switch10
        key="9"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('Switch10', $event)"
        @secondary="handleSecondaryClick('Switch10', $event)"
      >
        Компонент 10
      </ce-switch10>
      <ce-slider11
        key="10"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('Slider11', $event)"
        @secondary="handleSecondaryClick('Slider11', $event)"
      >
        Компонент 11
      </ce-slider11>
      <ce-progress12
        key="11"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('Progress12', $event)"
        @secondary="handleSecondaryClick('Progress12', $event)"
      >
        Компонент 12
      </ce-progress12>
      <ce-tooltip13
        key="12"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('Tooltip13', $event)"
        @secondary="handleSecondaryClick('Tooltip13', $event)"
      >
        Компонент 13
      </ce-tooltip13>
      <ce-dropdown14
        key="13"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('Dropdown14', $event)"
        @secondary="handleSecondaryClick('Dropdown14', $event)"
      >
        Компонент 14
      </ce-dropdown14>
      <ce-list15
        key="14"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('List15', $event)"
        @secondary="handleSecondaryClick('List15', $event)"
      >
        Компонент 15
      </ce-list15>
      <ce-table16
        key="15"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('Table16', $event)"
        @secondary="handleSecondaryClick('Table16', $event)"
      >
        Компонент 16
      </ce-table16>
      <ce-tab17
        key="16"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('Tab17', $event)"
        @secondary="handleSecondaryClick('Tab17', $event)"
      >
        Компонент 17
      </ce-tab17>
      <ce-accordion18
        key="17"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('Accordion18', $event)"
        @secondary="handleSecondaryClick('Accordion18', $event)"
      >
        Компонент 18
      </ce-accordion18>
      <ce-carousel19
        key="18"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('Carousel19', $event)"
        @secondary="handleSecondaryClick('Carousel19', $event)"
      >
        Компонент 19
      </ce-carousel19>
      <ce-form20
        key="19"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('Form20', $event)"
        @secondary="handleSecondaryClick('Form20', $event)"
      >
        Компонент 20
      </ce-form20>
      <ce-select21
        key="20"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('Select21', $event)"
        @secondary="handleSecondaryClick('Select21', $event)"
      >
        Компонент 21
      </ce-select21>
      <ce-textarea22
        key="21"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('Textarea22', $event)"
        @secondary="handleSecondaryClick('Textarea22', $event)"
      >
        Компонент 22
      </ce-textarea22>
      <ce-spinner23
        key="22"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('Spinner23', $event)"
        @secondary="handleSecondaryClick('Spinner23', $event)"
      >
        Компонент 23
      </ce-spinner23>
      <ce-breadcrumb24
        key="23"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('Breadcrumb24', $event)"
        @secondary="handleSecondaryClick('Breadcrumb24', $event)"
      >
        Компонент 24
      </ce-breadcrumb24>
      <ce-pagination25
        key="24"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('Pagination25', $event)"
        @secondary="handleSecondaryClick('Pagination25', $event)"
      >
        Компонент 25
      </ce-pagination25>
      <ce-navbar26
        key="25"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('Navbar26', $event)"
        @secondary="handleSecondaryClick('Navbar26', $event)"
      >
        Компонент 26
      </ce-navbar26>
      <ce-sidebar27
        key="26"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('Sidebar27', $event)"
        @secondary="handleSecondaryClick('Sidebar27', $event)"
      >
        Компонент 27
      </ce-sidebar27>
      <ce-footer28
        key="27"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('Footer28', $event)"
        @secondary="handleSecondaryClick('Footer28', $event)"
      >
        Компонент 28
      </ce-footer28>
      <ce-header29
        key="28"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('Header29', $event)"
        @secondary="handleSecondaryClick('Header29', $event)"
      >
        Компонент 29
      </ce-header29>
      <ce-menu30
        key="29"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('Menu30', $event)"
        @secondary="handleSecondaryClick('Menu30', $event)"
      >
        Компонент 30
      </ce-menu30>
      <ce-panel31
        key="30"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('Panel31', $event)"
        @secondary="handleSecondaryClick('Panel31', $event)"
      >
        Компонент 31
      </ce-panel31>
      <ce-dialog32
        key="31"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('Dialog32', $event)"
        @secondary="handleSecondaryClick('Dialog32', $event)"
      >
        Компонент 32
      </ce-dialog32>
      <ce-toast33
        key="32"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('Toast33', $event)"
        @secondary="handleSecondaryClick('Toast33', $event)"
      >
        Компонент 33
      </ce-toast33>
      <ce-notification34
        key="33"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('Notification34', $event)"
        @secondary="handleSecondaryClick('Notification34', $event)"
      >
        Компонент 34
      </ce-notification34>
      <ce-popover35
        key="34"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('Popover35', $event)"
        @secondary="handleSecondaryClick('Popover35', $event)"
      >
        Компонент 35
      </ce-popover35>
      <ce-calendar36
        key="35"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('Calendar36', $event)"
        @secondary="handleSecondaryClick('Calendar36', $event)"
      >
        Компонент 36
      </ce-calendar36>
      <ce-date-picker37
        key="36"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DatePicker37', $event)"
        @secondary="handleSecondaryClick('DatePicker37', $event)"
      >
        Компонент 37
      </ce-date-picker37>
      <ce-time-picker38
        key="37"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('TimePicker38', $event)"
        @secondary="handleSecondaryClick('TimePicker38', $event)"
      >
        Компонент 38
      </ce-time-picker38>
      <ce-color-picker39
        key="38"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('ColorPicker39', $event)"
        @secondary="handleSecondaryClick('ColorPicker39', $event)"
      >
        Компонент 39
      </ce-color-picker39>
      <ce-file-upload40
        key="39"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('FileUpload40', $event)"
        @secondary="handleSecondaryClick('FileUpload40', $event)"
      >
        Компонент 40
      </ce-file-upload40>
      <ce-rating41
        key="40"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('Rating41', $event)"
        @secondary="handleSecondaryClick('Rating41', $event)"
      >
        Компонент 41
      </ce-rating41>
      <ce-search42
        key="41"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('Search42', $event)"
        @secondary="handleSecondaryClick('Search42', $event)"
      >
        Компонент 42
      </ce-search42>
      <ce-filter43
        key="42"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('Filter43', $event)"
        @secondary="handleSecondaryClick('Filter43', $event)"
      >
        Компонент 43
      </ce-filter43>
      <ce-stepper44
        key="43"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('Stepper44', $event)"
        @secondary="handleSecondaryClick('Stepper44', $event)"
      >
        Компонент 44
      </ce-stepper44>
      <ce-timeline45
        key="44"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('Timeline45', $event)"
        @secondary="handleSecondaryClick('Timeline45', $event)"
      >
        Компонент 45
      </ce-timeline45>
      <ce-chart46
        key="45"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('Chart46', $event)"
        @secondary="handleSecondaryClick('Chart46', $event)"
      >
        Компонент 46
      </ce-chart46>
      <ce-grid47
        key="46"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('Grid47', $event)"
        @secondary="handleSecondaryClick('Grid47', $event)"
      >
        Компонент 47
      </ce-grid47>
      <ce-layout48
        key="47"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('Layout48', $event)"
        @secondary="handleSecondaryClick('Layout48', $event)"
      >
        Компонент 48
      </ce-layout48>
      <ce-container49
        key="48"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('Container49', $event)"
        @secondary="handleSecondaryClick('Container49', $event)"
      >
        Компонент 49
      </ce-container49>
      <ce-button50
        key="49"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('Button50', $event)"
        @secondary="handleSecondaryClick('Button50', $event)"
      >
        Компонент 50
      </ce-button50>
      <ce-secondary-input51
        key="50"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondaryInput51', $event)"
        @secondary="handleSecondaryClick('SecondaryInput51', $event)"
      >
        Компонент 51
      </ce-secondary-input51>
      <ce-secondary-card52
        key="51"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondaryCard52', $event)"
        @secondary="handleSecondaryClick('SecondaryCard52', $event)"
      >
        Компонент 52
      </ce-secondary-card52>
      <ce-secondary-modal53
        key="52"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondaryModal53', $event)"
        @secondary="handleSecondaryClick('SecondaryModal53', $event)"
      >
        Компонент 53
      </ce-secondary-modal53>
      <ce-secondary-icon54
        key="53"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondaryIcon54', $event)"
        @secondary="handleSecondaryClick('SecondaryIcon54', $event)"
      >
        Компонент 54
      </ce-secondary-icon54>
      <ce-secondary-badge55
        key="54"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondaryBadge55', $event)"
        @secondary="handleSecondaryClick('SecondaryBadge55', $event)"
      >
        Компонент 55
      </ce-secondary-badge55>
      <ce-secondary-alert56
        key="55"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondaryAlert56', $event)"
        @secondary="handleSecondaryClick('SecondaryAlert56', $event)"
      >
        Компонент 56
      </ce-secondary-alert56>
      <ce-secondary-avatar57
        key="56"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondaryAvatar57', $event)"
        @secondary="handleSecondaryClick('SecondaryAvatar57', $event)"
      >
        Компонент 57
      </ce-secondary-avatar57>
      <ce-secondary-checkbox58
        key="57"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondaryCheckbox58', $event)"
        @secondary="handleSecondaryClick('SecondaryCheckbox58', $event)"
      >
        Компонент 58
      </ce-secondary-checkbox58>
      <ce-secondary-radio59
        key="58"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondaryRadio59', $event)"
        @secondary="handleSecondaryClick('SecondaryRadio59', $event)"
      >
        Компонент 59
      </ce-secondary-radio59>
      <ce-secondary-switch60
        key="59"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondarySwitch60', $event)"
        @secondary="handleSecondaryClick('SecondarySwitch60', $event)"
      >
        Компонент 60
      </ce-secondary-switch60>
      <ce-secondary-slider61
        key="60"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySlider61', $event)"
        @secondary="handleSecondaryClick('SecondarySlider61', $event)"
      >
        Компонент 61
      </ce-secondary-slider61>
      <ce-secondary-progress62
        key="61"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondaryProgress62', $event)"
        @secondary="handleSecondaryClick('SecondaryProgress62', $event)"
      >
        Компонент 62
      </ce-secondary-progress62>
      <ce-secondary-tooltip63
        key="62"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondaryTooltip63', $event)"
        @secondary="handleSecondaryClick('SecondaryTooltip63', $event)"
      >
        Компонент 63
      </ce-secondary-tooltip63>
      <ce-secondary-dropdown64
        key="63"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondaryDropdown64', $event)"
        @secondary="handleSecondaryClick('SecondaryDropdown64', $event)"
      >
        Компонент 64
      </ce-secondary-dropdown64>
      <ce-secondary-list65
        key="64"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondaryList65', $event)"
        @secondary="handleSecondaryClick('SecondaryList65', $event)"
      >
        Компонент 65
      </ce-secondary-list65>
      <ce-secondary-table66
        key="65"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondaryTable66', $event)"
        @secondary="handleSecondaryClick('SecondaryTable66', $event)"
      >
        Компонент 66
      </ce-secondary-table66>
      <ce-secondary-tab67
        key="66"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondaryTab67', $event)"
        @secondary="handleSecondaryClick('SecondaryTab67', $event)"
      >
        Компонент 67
      </ce-secondary-tab67>
      <ce-secondary-accordion68
        key="67"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondaryAccordion68', $event)"
        @secondary="handleSecondaryClick('SecondaryAccordion68', $event)"
      >
        Компонент 68
      </ce-secondary-accordion68>
      <ce-secondary-carousel69
        key="68"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondaryCarousel69', $event)"
        @secondary="handleSecondaryClick('SecondaryCarousel69', $event)"
      >
        Компонент 69
      </ce-secondary-carousel69>
      <ce-secondary-form70
        key="69"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondaryForm70', $event)"
        @secondary="handleSecondaryClick('SecondaryForm70', $event)"
      >
        Компонент 70
      </ce-secondary-form70>
      <ce-secondary-select71
        key="70"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySelect71', $event)"
        @secondary="handleSecondaryClick('SecondarySelect71', $event)"
      >
        Компонент 71
      </ce-secondary-select71>
      <ce-secondary-textarea72
        key="71"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondaryTextarea72', $event)"
        @secondary="handleSecondaryClick('SecondaryTextarea72', $event)"
      >
        Компонент 72
      </ce-secondary-textarea72>
      <ce-secondary-spinner73
        key="72"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondarySpinner73', $event)"
        @secondary="handleSecondaryClick('SecondarySpinner73', $event)"
      >
        Компонент 73
      </ce-secondary-spinner73>
      <ce-secondary-breadcrumb74
        key="73"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondaryBreadcrumb74', $event)"
        @secondary="handleSecondaryClick('SecondaryBreadcrumb74', $event)"
      >
        Компонент 74
      </ce-secondary-breadcrumb74>
      <ce-secondary-pagination75
        key="74"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondaryPagination75', $event)"
        @secondary="handleSecondaryClick('SecondaryPagination75', $event)"
      >
        Компонент 75
      </ce-secondary-pagination75>
      <ce-secondary-navbar76
        key="75"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondaryNavbar76', $event)"
        @secondary="handleSecondaryClick('SecondaryNavbar76', $event)"
      >
        Компонент 76
      </ce-secondary-navbar76>
      <ce-secondary-sidebar77
        key="76"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondarySidebar77', $event)"
        @secondary="handleSecondaryClick('SecondarySidebar77', $event)"
      >
        Компонент 77
      </ce-secondary-sidebar77>
      <ce-secondary-footer78
        key="77"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondaryFooter78', $event)"
        @secondary="handleSecondaryClick('SecondaryFooter78', $event)"
      >
        Компонент 78
      </ce-secondary-footer78>
      <ce-secondary-header79
        key="78"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondaryHeader79', $event)"
        @secondary="handleSecondaryClick('SecondaryHeader79', $event)"
      >
        Компонент 79
      </ce-secondary-header79>
      <ce-secondary-menu80
        key="79"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondaryMenu80', $event)"
        @secondary="handleSecondaryClick('SecondaryMenu80', $event)"
      >
        Компонент 80
      </ce-secondary-menu80>
      <ce-secondary-panel81
        key="80"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondaryPanel81', $event)"
        @secondary="handleSecondaryClick('SecondaryPanel81', $event)"
      >
        Компонент 81
      </ce-secondary-panel81>
      <ce-secondary-dialog82
        key="81"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondaryDialog82', $event)"
        @secondary="handleSecondaryClick('SecondaryDialog82', $event)"
      >
        Компонент 82
      </ce-secondary-dialog82>
      <ce-secondary-toast83
        key="82"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondaryToast83', $event)"
        @secondary="handleSecondaryClick('SecondaryToast83', $event)"
      >
        Компонент 83
      </ce-secondary-toast83>
      <ce-secondary-notification84
        key="83"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondaryNotification84', $event)"
        @secondary="handleSecondaryClick('SecondaryNotification84', $event)"
      >
        Компонент 84
      </ce-secondary-notification84>
      <ce-secondary-popover85
        key="84"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondaryPopover85', $event)"
        @secondary="handleSecondaryClick('SecondaryPopover85', $event)"
      >
        Компонент 85
      </ce-secondary-popover85>
      <ce-secondary-calendar86
        key="85"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondaryCalendar86', $event)"
        @secondary="handleSecondaryClick('SecondaryCalendar86', $event)"
      >
        Компонент 86
      </ce-secondary-calendar86>
      <ce-secondary-date-picker87
        key="86"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondaryDatePicker87', $event)"
        @secondary="handleSecondaryClick('SecondaryDatePicker87', $event)"
      >
        Компонент 87
      </ce-secondary-date-picker87>
      <ce-secondary-time-picker88
        key="87"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondaryTimePicker88', $event)"
        @secondary="handleSecondaryClick('SecondaryTimePicker88', $event)"
      >
        Компонент 88
      </ce-secondary-time-picker88>
      <ce-secondary-color-picker89
        key="88"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondaryColorPicker89', $event)"
        @secondary="handleSecondaryClick('SecondaryColorPicker89', $event)"
      >
        Компонент 89
      </ce-secondary-color-picker89>
      <ce-secondary-file-upload90
        key="89"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondaryFileUpload90', $event)"
        @secondary="handleSecondaryClick('SecondaryFileUpload90', $event)"
      >
        Компонент 90
      </ce-secondary-file-upload90>
      <ce-secondary-rating91
        key="90"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondaryRating91', $event)"
        @secondary="handleSecondaryClick('SecondaryRating91', $event)"
      >
        Компонент 91
      </ce-secondary-rating91>
      <ce-secondary-search92
        key="91"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondarySearch92', $event)"
        @secondary="handleSecondaryClick('SecondarySearch92', $event)"
      >
        Компонент 92
      </ce-secondary-search92>
      <ce-secondary-filter93
        key="92"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondaryFilter93', $event)"
        @secondary="handleSecondaryClick('SecondaryFilter93', $event)"
      >
        Компонент 93
      </ce-secondary-filter93>
      <ce-secondary-stepper94
        key="93"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondaryStepper94', $event)"
        @secondary="handleSecondaryClick('SecondaryStepper94', $event)"
      >
        Компонент 94
      </ce-secondary-stepper94>
      <ce-secondary-timeline95
        key="94"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondaryTimeline95', $event)"
        @secondary="handleSecondaryClick('SecondaryTimeline95', $event)"
      >
        Компонент 95
      </ce-secondary-timeline95>
      <ce-secondary-chart96
        key="95"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondaryChart96', $event)"
        @secondary="handleSecondaryClick('SecondaryChart96', $event)"
      >
        Компонент 96
      </ce-secondary-chart96>
      <ce-secondary-grid97
        key="96"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondaryGrid97', $event)"
        @secondary="handleSecondaryClick('SecondaryGrid97', $event)"
      >
        Компонент 97
      </ce-secondary-grid97>
      <ce-secondary-layout98
        key="97"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondaryLayout98', $event)"
        @secondary="handleSecondaryClick('SecondaryLayout98', $event)"
      >
        Компонент 98
      </ce-secondary-layout98>
      <ce-secondary-container99
        key="98"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondaryContainer99', $event)"
        @secondary="handleSecondaryClick('SecondaryContainer99', $event)"
      >
        Компонент 99
      </ce-secondary-container99>
      <ce-success-button100
        key="99"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessButton100', $event)"
        @secondary="handleSecondaryClick('SuccessButton100', $event)"
      >
        Компонент 100
      </ce-success-button100>
      <ce-success-input101
        key="100"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessInput101', $event)"
        @secondary="handleSecondaryClick('SuccessInput101', $event)"
      >
        Компонент 101
      </ce-success-input101>
      <ce-success-card102
        key="101"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessCard102', $event)"
        @secondary="handleSecondaryClick('SuccessCard102', $event)"
      >
        Компонент 102
      </ce-success-card102>
      <ce-success-modal103
        key="102"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessModal103', $event)"
        @secondary="handleSecondaryClick('SuccessModal103', $event)"
      >
        Компонент 103
      </ce-success-modal103>
      <ce-success-icon104
        key="103"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessIcon104', $event)"
        @secondary="handleSecondaryClick('SuccessIcon104', $event)"
      >
        Компонент 104
      </ce-success-icon104>
      <ce-success-badge105
        key="104"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessBadge105', $event)"
        @secondary="handleSecondaryClick('SuccessBadge105', $event)"
      >
        Компонент 105
      </ce-success-badge105>
      <ce-success-alert106
        key="105"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessAlert106', $event)"
        @secondary="handleSecondaryClick('SuccessAlert106', $event)"
      >
        Компонент 106
      </ce-success-alert106>
      <ce-success-avatar107
        key="106"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessAvatar107', $event)"
        @secondary="handleSecondaryClick('SuccessAvatar107', $event)"
      >
        Компонент 107
      </ce-success-avatar107>
      <ce-success-checkbox108
        key="107"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessCheckbox108', $event)"
        @secondary="handleSecondaryClick('SuccessCheckbox108', $event)"
      >
        Компонент 108
      </ce-success-checkbox108>
      <ce-success-radio109
        key="108"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessRadio109', $event)"
        @secondary="handleSecondaryClick('SuccessRadio109', $event)"
      >
        Компонент 109
      </ce-success-radio109>
      <ce-success-switch110
        key="109"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessSwitch110', $event)"
        @secondary="handleSecondaryClick('SuccessSwitch110', $event)"
      >
        Компонент 110
      </ce-success-switch110>
      <ce-success-slider111
        key="110"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSlider111', $event)"
        @secondary="handleSecondaryClick('SuccessSlider111', $event)"
      >
        Компонент 111
      </ce-success-slider111>
      <ce-success-progress112
        key="111"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessProgress112', $event)"
        @secondary="handleSecondaryClick('SuccessProgress112', $event)"
      >
        Компонент 112
      </ce-success-progress112>
      <ce-success-tooltip113
        key="112"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessTooltip113', $event)"
        @secondary="handleSecondaryClick('SuccessTooltip113', $event)"
      >
        Компонент 113
      </ce-success-tooltip113>
      <ce-success-dropdown114
        key="113"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessDropdown114', $event)"
        @secondary="handleSecondaryClick('SuccessDropdown114', $event)"
      >
        Компонент 114
      </ce-success-dropdown114>
      <ce-success-list115
        key="114"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessList115', $event)"
        @secondary="handleSecondaryClick('SuccessList115', $event)"
      >
        Компонент 115
      </ce-success-list115>
      <ce-success-table116
        key="115"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessTable116', $event)"
        @secondary="handleSecondaryClick('SuccessTable116', $event)"
      >
        Компонент 116
      </ce-success-table116>
      <ce-success-tab117
        key="116"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessTab117', $event)"
        @secondary="handleSecondaryClick('SuccessTab117', $event)"
      >
        Компонент 117
      </ce-success-tab117>
      <ce-success-accordion118
        key="117"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessAccordion118', $event)"
        @secondary="handleSecondaryClick('SuccessAccordion118', $event)"
      >
        Компонент 118
      </ce-success-accordion118>
      <ce-success-carousel119
        key="118"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessCarousel119', $event)"
        @secondary="handleSecondaryClick('SuccessCarousel119', $event)"
      >
        Компонент 119
      </ce-success-carousel119>
      <ce-success-form120
        key="119"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessForm120', $event)"
        @secondary="handleSecondaryClick('SuccessForm120', $event)"
      >
        Компонент 120
      </ce-success-form120>
      <ce-success-select121
        key="120"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSelect121', $event)"
        @secondary="handleSecondaryClick('SuccessSelect121', $event)"
      >
        Компонент 121
      </ce-success-select121>
      <ce-success-textarea122
        key="121"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessTextarea122', $event)"
        @secondary="handleSecondaryClick('SuccessTextarea122', $event)"
      >
        Компонент 122
      </ce-success-textarea122>
      <ce-success-spinner123
        key="122"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessSpinner123', $event)"
        @secondary="handleSecondaryClick('SuccessSpinner123', $event)"
      >
        Компонент 123
      </ce-success-spinner123>
      <ce-success-breadcrumb124
        key="123"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessBreadcrumb124', $event)"
        @secondary="handleSecondaryClick('SuccessBreadcrumb124', $event)"
      >
        Компонент 124
      </ce-success-breadcrumb124>
      <ce-success-pagination125
        key="124"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessPagination125', $event)"
        @secondary="handleSecondaryClick('SuccessPagination125', $event)"
      >
        Компонент 125
      </ce-success-pagination125>
      <ce-success-navbar126
        key="125"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessNavbar126', $event)"
        @secondary="handleSecondaryClick('SuccessNavbar126', $event)"
      >
        Компонент 126
      </ce-success-navbar126>
      <ce-success-sidebar127
        key="126"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessSidebar127', $event)"
        @secondary="handleSecondaryClick('SuccessSidebar127', $event)"
      >
        Компонент 127
      </ce-success-sidebar127>
      <ce-success-footer128
        key="127"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessFooter128', $event)"
        @secondary="handleSecondaryClick('SuccessFooter128', $event)"
      >
        Компонент 128
      </ce-success-footer128>
      <ce-success-header129
        key="128"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessHeader129', $event)"
        @secondary="handleSecondaryClick('SuccessHeader129', $event)"
      >
        Компонент 129
      </ce-success-header129>
      <ce-success-menu130
        key="129"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessMenu130', $event)"
        @secondary="handleSecondaryClick('SuccessMenu130', $event)"
      >
        Компонент 130
      </ce-success-menu130>
      <ce-success-panel131
        key="130"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessPanel131', $event)"
        @secondary="handleSecondaryClick('SuccessPanel131', $event)"
      >
        Компонент 131
      </ce-success-panel131>
      <ce-success-dialog132
        key="131"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessDialog132', $event)"
        @secondary="handleSecondaryClick('SuccessDialog132', $event)"
      >
        Компонент 132
      </ce-success-dialog132>
      <ce-success-toast133
        key="132"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessToast133', $event)"
        @secondary="handleSecondaryClick('SuccessToast133', $event)"
      >
        Компонент 133
      </ce-success-toast133>
      <ce-success-notification134
        key="133"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessNotification134', $event)"
        @secondary="handleSecondaryClick('SuccessNotification134', $event)"
      >
        Компонент 134
      </ce-success-notification134>
      <ce-success-popover135
        key="134"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessPopover135', $event)"
        @secondary="handleSecondaryClick('SuccessPopover135', $event)"
      >
        Компонент 135
      </ce-success-popover135>
      <ce-success-calendar136
        key="135"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessCalendar136', $event)"
        @secondary="handleSecondaryClick('SuccessCalendar136', $event)"
      >
        Компонент 136
      </ce-success-calendar136>
      <ce-success-date-picker137
        key="136"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessDatePicker137', $event)"
        @secondary="handleSecondaryClick('SuccessDatePicker137', $event)"
      >
        Компонент 137
      </ce-success-date-picker137>
      <ce-success-time-picker138
        key="137"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessTimePicker138', $event)"
        @secondary="handleSecondaryClick('SuccessTimePicker138', $event)"
      >
        Компонент 138
      </ce-success-time-picker138>
      <ce-success-color-picker139
        key="138"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessColorPicker139', $event)"
        @secondary="handleSecondaryClick('SuccessColorPicker139', $event)"
      >
        Компонент 139
      </ce-success-color-picker139>
      <ce-success-file-upload140
        key="139"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessFileUpload140', $event)"
        @secondary="handleSecondaryClick('SuccessFileUpload140', $event)"
      >
        Компонент 140
      </ce-success-file-upload140>
      <ce-success-rating141
        key="140"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessRating141', $event)"
        @secondary="handleSecondaryClick('SuccessRating141', $event)"
      >
        Компонент 141
      </ce-success-rating141>
      <ce-success-search142
        key="141"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessSearch142', $event)"
        @secondary="handleSecondaryClick('SuccessSearch142', $event)"
      >
        Компонент 142
      </ce-success-search142>
      <ce-success-filter143
        key="142"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessFilter143', $event)"
        @secondary="handleSecondaryClick('SuccessFilter143', $event)"
      >
        Компонент 143
      </ce-success-filter143>
      <ce-success-stepper144
        key="143"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessStepper144', $event)"
        @secondary="handleSecondaryClick('SuccessStepper144', $event)"
      >
        Компонент 144
      </ce-success-stepper144>
      <ce-success-timeline145
        key="144"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessTimeline145', $event)"
        @secondary="handleSecondaryClick('SuccessTimeline145', $event)"
      >
        Компонент 145
      </ce-success-timeline145>
      <ce-success-chart146
        key="145"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessChart146', $event)"
        @secondary="handleSecondaryClick('SuccessChart146', $event)"
      >
        Компонент 146
      </ce-success-chart146>
      <ce-success-grid147
        key="146"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessGrid147', $event)"
        @secondary="handleSecondaryClick('SuccessGrid147', $event)"
      >
        Компонент 147
      </ce-success-grid147>
      <ce-success-layout148
        key="147"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessLayout148', $event)"
        @secondary="handleSecondaryClick('SuccessLayout148', $event)"
      >
        Компонент 148
      </ce-success-layout148>
      <ce-success-container149
        key="148"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessContainer149', $event)"
        @secondary="handleSecondaryClick('SuccessContainer149', $event)"
      >
        Компонент 149
      </ce-success-container149>
      <ce-warning-button150
        key="149"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('WarningButton150', $event)"
        @secondary="handleSecondaryClick('WarningButton150', $event)"
      >
        Компонент 150
      </ce-warning-button150>
      <ce-xs-input151
        key="150"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsInput151', $event)"
        @secondary="handleSecondaryClick('XsInput151', $event)"
      >
        Компонент 151
      </ce-xs-input151>
      <ce-xs-card152
        key="151"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsCard152', $event)"
        @secondary="handleSecondaryClick('XsCard152', $event)"
      >
        Компонент 152
      </ce-xs-card152>
      <ce-xs-modal153
        key="152"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsModal153', $event)"
        @secondary="handleSecondaryClick('XsModal153', $event)"
      >
        Компонент 153
      </ce-xs-modal153>
      <ce-xs-icon154
        key="153"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsIcon154', $event)"
        @secondary="handleSecondaryClick('XsIcon154', $event)"
      >
        Компонент 154
      </ce-xs-icon154>
      <ce-xs-badge155
        key="154"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsBadge155', $event)"
        @secondary="handleSecondaryClick('XsBadge155', $event)"
      >
        Компонент 155
      </ce-xs-badge155>
      <ce-xs-alert156
        key="155"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsAlert156', $event)"
        @secondary="handleSecondaryClick('XsAlert156', $event)"
      >
        Компонент 156
      </ce-xs-alert156>
      <ce-xs-avatar157
        key="156"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsAvatar157', $event)"
        @secondary="handleSecondaryClick('XsAvatar157', $event)"
      >
        Компонент 157
      </ce-xs-avatar157>
      <ce-xs-checkbox158
        key="157"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsCheckbox158', $event)"
        @secondary="handleSecondaryClick('XsCheckbox158', $event)"
      >
        Компонент 158
      </ce-xs-checkbox158>
      <ce-xs-radio159
        key="158"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsRadio159', $event)"
        @secondary="handleSecondaryClick('XsRadio159', $event)"
      >
        Компонент 159
      </ce-xs-radio159>
      <ce-xs-switch160
        key="159"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsSwitch160', $event)"
        @secondary="handleSecondaryClick('XsSwitch160', $event)"
      >
        Компонент 160
      </ce-xs-switch160>
      <ce-xs-slider161
        key="160"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsSlider161', $event)"
        @secondary="handleSecondaryClick('XsSlider161', $event)"
      >
        Компонент 161
      </ce-xs-slider161>
      <ce-xs-progress162
        key="161"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsProgress162', $event)"
        @secondary="handleSecondaryClick('XsProgress162', $event)"
      >
        Компонент 162
      </ce-xs-progress162>
      <ce-xs-tooltip163
        key="162"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsTooltip163', $event)"
        @secondary="handleSecondaryClick('XsTooltip163', $event)"
      >
        Компонент 163
      </ce-xs-tooltip163>
      <ce-xs-dropdown164
        key="163"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsDropdown164', $event)"
        @secondary="handleSecondaryClick('XsDropdown164', $event)"
      >
        Компонент 164
      </ce-xs-dropdown164>
      <ce-xs-list165
        key="164"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsList165', $event)"
        @secondary="handleSecondaryClick('XsList165', $event)"
      >
        Компонент 165
      </ce-xs-list165>
      <ce-xs-table166
        key="165"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsTable166', $event)"
        @secondary="handleSecondaryClick('XsTable166', $event)"
      >
        Компонент 166
      </ce-xs-table166>
      <ce-xs-tab167
        key="166"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsTab167', $event)"
        @secondary="handleSecondaryClick('XsTab167', $event)"
      >
        Компонент 167
      </ce-xs-tab167>
      <ce-xs-accordion168
        key="167"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsAccordion168', $event)"
        @secondary="handleSecondaryClick('XsAccordion168', $event)"
      >
        Компонент 168
      </ce-xs-accordion168>
      <ce-xs-carousel169
        key="168"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsCarousel169', $event)"
        @secondary="handleSecondaryClick('XsCarousel169', $event)"
      >
        Компонент 169
      </ce-xs-carousel169>
      <ce-xs-form170
        key="169"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsForm170', $event)"
        @secondary="handleSecondaryClick('XsForm170', $event)"
      >
        Компонент 170
      </ce-xs-form170>
      <ce-xs-select171
        key="170"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsSelect171', $event)"
        @secondary="handleSecondaryClick('XsSelect171', $event)"
      >
        Компонент 171
      </ce-xs-select171>
      <ce-xs-textarea172
        key="171"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsTextarea172', $event)"
        @secondary="handleSecondaryClick('XsTextarea172', $event)"
      >
        Компонент 172
      </ce-xs-textarea172>
      <ce-xs-spinner173
        key="172"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsSpinner173', $event)"
        @secondary="handleSecondaryClick('XsSpinner173', $event)"
      >
        Компонент 173
      </ce-xs-spinner173>
      <ce-xs-breadcrumb174
        key="173"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsBreadcrumb174', $event)"
        @secondary="handleSecondaryClick('XsBreadcrumb174', $event)"
      >
        Компонент 174
      </ce-xs-breadcrumb174>
      <ce-xs-pagination175
        key="174"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsPagination175', $event)"
        @secondary="handleSecondaryClick('XsPagination175', $event)"
      >
        Компонент 175
      </ce-xs-pagination175>
      <ce-xs-navbar176
        key="175"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsNavbar176', $event)"
        @secondary="handleSecondaryClick('XsNavbar176', $event)"
      >
        Компонент 176
      </ce-xs-navbar176>
      <ce-xs-sidebar177
        key="176"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsSidebar177', $event)"
        @secondary="handleSecondaryClick('XsSidebar177', $event)"
      >
        Компонент 177
      </ce-xs-sidebar177>
      <ce-xs-footer178
        key="177"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsFooter178', $event)"
        @secondary="handleSecondaryClick('XsFooter178', $event)"
      >
        Компонент 178
      </ce-xs-footer178>
      <ce-xs-header179
        key="178"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsHeader179', $event)"
        @secondary="handleSecondaryClick('XsHeader179', $event)"
      >
        Компонент 179
      </ce-xs-header179>
      <ce-xs-menu180
        key="179"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsMenu180', $event)"
        @secondary="handleSecondaryClick('XsMenu180', $event)"
      >
        Компонент 180
      </ce-xs-menu180>
      <ce-xs-panel181
        key="180"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsPanel181', $event)"
        @secondary="handleSecondaryClick('XsPanel181', $event)"
      >
        Компонент 181
      </ce-xs-panel181>
      <ce-xs-dialog182
        key="181"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsDialog182', $event)"
        @secondary="handleSecondaryClick('XsDialog182', $event)"
      >
        Компонент 182
      </ce-xs-dialog182>
      <ce-xs-toast183
        key="182"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsToast183', $event)"
        @secondary="handleSecondaryClick('XsToast183', $event)"
      >
        Компонент 183
      </ce-xs-toast183>
      <ce-xs-notification184
        key="183"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsNotification184', $event)"
        @secondary="handleSecondaryClick('XsNotification184', $event)"
      >
        Компонент 184
      </ce-xs-notification184>
      <ce-xs-popover185
        key="184"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsPopover185', $event)"
        @secondary="handleSecondaryClick('XsPopover185', $event)"
      >
        Компонент 185
      </ce-xs-popover185>
      <ce-xs-calendar186
        key="185"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsCalendar186', $event)"
        @secondary="handleSecondaryClick('XsCalendar186', $event)"
      >
        Компонент 186
      </ce-xs-calendar186>
      <ce-xs-date-picker187
        key="186"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsDatePicker187', $event)"
        @secondary="handleSecondaryClick('XsDatePicker187', $event)"
      >
        Компонент 187
      </ce-xs-date-picker187>
      <ce-xs-time-picker188
        key="187"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsTimePicker188', $event)"
        @secondary="handleSecondaryClick('XsTimePicker188', $event)"
      >
        Компонент 188
      </ce-xs-time-picker188>
      <ce-xs-color-picker189
        key="188"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsColorPicker189', $event)"
        @secondary="handleSecondaryClick('XsColorPicker189', $event)"
      >
        Компонент 189
      </ce-xs-color-picker189>
      <ce-xs-file-upload190
        key="189"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsFileUpload190', $event)"
        @secondary="handleSecondaryClick('XsFileUpload190', $event)"
      >
        Компонент 190
      </ce-xs-file-upload190>
      <ce-xs-rating191
        key="190"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsRating191', $event)"
        @secondary="handleSecondaryClick('XsRating191', $event)"
      >
        Компонент 191
      </ce-xs-rating191>
      <ce-xs-search192
        key="191"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsSearch192', $event)"
        @secondary="handleSecondaryClick('XsSearch192', $event)"
      >
        Компонент 192
      </ce-xs-search192>
      <ce-xs-filter193
        key="192"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsFilter193', $event)"
        @secondary="handleSecondaryClick('XsFilter193', $event)"
      >
        Компонент 193
      </ce-xs-filter193>
      <ce-xs-stepper194
        key="193"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsStepper194', $event)"
        @secondary="handleSecondaryClick('XsStepper194', $event)"
      >
        Компонент 194
      </ce-xs-stepper194>
      <ce-xs-timeline195
        key="194"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsTimeline195', $event)"
        @secondary="handleSecondaryClick('XsTimeline195', $event)"
      >
        Компонент 195
      </ce-xs-timeline195>
      <ce-xs-chart196
        key="195"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsChart196', $event)"
        @secondary="handleSecondaryClick('XsChart196', $event)"
      >
        Компонент 196
      </ce-xs-chart196>
      <ce-xs-grid197
        key="196"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsGrid197', $event)"
        @secondary="handleSecondaryClick('XsGrid197', $event)"
      >
        Компонент 197
      </ce-xs-grid197>
      <ce-xs-layout198
        key="197"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsLayout198', $event)"
        @secondary="handleSecondaryClick('XsLayout198', $event)"
      >
        Компонент 198
      </ce-xs-layout198>
      <ce-xs-container199
        key="198"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsContainer199', $event)"
        @secondary="handleSecondaryClick('XsContainer199', $event)"
      >
        Компонент 199
      </ce-xs-container199>
      <ce-xs-button200
        key="199"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsButton200', $event)"
        @secondary="handleSecondaryClick('XsButton200', $event)"
      >
        Компонент 200
      </ce-xs-button200>
      <ce-xs-input201
        key="200"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsInput201', $event)"
        @secondary="handleSecondaryClick('XsInput201', $event)"
      >
        Компонент 201
      </ce-xs-input201>
      <ce-xs-card202
        key="201"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsCard202', $event)"
        @secondary="handleSecondaryClick('XsCard202', $event)"
      >
        Компонент 202
      </ce-xs-card202>
      <ce-xs-modal203
        key="202"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsModal203', $event)"
        @secondary="handleSecondaryClick('XsModal203', $event)"
      >
        Компонент 203
      </ce-xs-modal203>
      <ce-xs-icon204
        key="203"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsIcon204', $event)"
        @secondary="handleSecondaryClick('XsIcon204', $event)"
      >
        Компонент 204
      </ce-xs-icon204>
      <ce-xs-badge205
        key="204"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsBadge205', $event)"
        @secondary="handleSecondaryClick('XsBadge205', $event)"
      >
        Компонент 205
      </ce-xs-badge205>
      <ce-xs-alert206
        key="205"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsAlert206', $event)"
        @secondary="handleSecondaryClick('XsAlert206', $event)"
      >
        Компонент 206
      </ce-xs-alert206>
      <ce-xs-avatar207
        key="206"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsAvatar207', $event)"
        @secondary="handleSecondaryClick('XsAvatar207', $event)"
      >
        Компонент 207
      </ce-xs-avatar207>
      <ce-xs-checkbox208
        key="207"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsCheckbox208', $event)"
        @secondary="handleSecondaryClick('XsCheckbox208', $event)"
      >
        Компонент 208
      </ce-xs-checkbox208>
      <ce-xs-radio209
        key="208"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsRadio209', $event)"
        @secondary="handleSecondaryClick('XsRadio209', $event)"
      >
        Компонент 209
      </ce-xs-radio209>
      <ce-xs-switch210
        key="209"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsSwitch210', $event)"
        @secondary="handleSecondaryClick('XsSwitch210', $event)"
      >
        Компонент 210
      </ce-xs-switch210>
      <ce-xs-slider211
        key="210"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsSlider211', $event)"
        @secondary="handleSecondaryClick('XsSlider211', $event)"
      >
        Компонент 211
      </ce-xs-slider211>
      <ce-xs-progress212
        key="211"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsProgress212', $event)"
        @secondary="handleSecondaryClick('XsProgress212', $event)"
      >
        Компонент 212
      </ce-xs-progress212>
      <ce-xs-tooltip213
        key="212"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsTooltip213', $event)"
        @secondary="handleSecondaryClick('XsTooltip213', $event)"
      >
        Компонент 213
      </ce-xs-tooltip213>
      <ce-xs-dropdown214
        key="213"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsDropdown214', $event)"
        @secondary="handleSecondaryClick('XsDropdown214', $event)"
      >
        Компонент 214
      </ce-xs-dropdown214>
      <ce-xs-list215
        key="214"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsList215', $event)"
        @secondary="handleSecondaryClick('XsList215', $event)"
      >
        Компонент 215
      </ce-xs-list215>
      <ce-xs-table216
        key="215"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsTable216', $event)"
        @secondary="handleSecondaryClick('XsTable216', $event)"
      >
        Компонент 216
      </ce-xs-table216>
      <ce-xs-tab217
        key="216"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsTab217', $event)"
        @secondary="handleSecondaryClick('XsTab217', $event)"
      >
        Компонент 217
      </ce-xs-tab217>
      <ce-xs-accordion218
        key="217"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsAccordion218', $event)"
        @secondary="handleSecondaryClick('XsAccordion218', $event)"
      >
        Компонент 218
      </ce-xs-accordion218>
      <ce-xs-carousel219
        key="218"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsCarousel219', $event)"
        @secondary="handleSecondaryClick('XsCarousel219', $event)"
      >
        Компонент 219
      </ce-xs-carousel219>
      <ce-xs-form220
        key="219"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsForm220', $event)"
        @secondary="handleSecondaryClick('XsForm220', $event)"
      >
        Компонент 220
      </ce-xs-form220>
      <ce-xs-select221
        key="220"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsSelect221', $event)"
        @secondary="handleSecondaryClick('XsSelect221', $event)"
      >
        Компонент 221
      </ce-xs-select221>
      <ce-xs-textarea222
        key="221"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsTextarea222', $event)"
        @secondary="handleSecondaryClick('XsTextarea222', $event)"
      >
        Компонент 222
      </ce-xs-textarea222>
      <ce-xs-spinner223
        key="222"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsSpinner223', $event)"
        @secondary="handleSecondaryClick('XsSpinner223', $event)"
      >
        Компонент 223
      </ce-xs-spinner223>
      <ce-xs-breadcrumb224
        key="223"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsBreadcrumb224', $event)"
        @secondary="handleSecondaryClick('XsBreadcrumb224', $event)"
      >
        Компонент 224
      </ce-xs-breadcrumb224>
      <ce-xs-pagination225
        key="224"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsPagination225', $event)"
        @secondary="handleSecondaryClick('XsPagination225', $event)"
      >
        Компонент 225
      </ce-xs-pagination225>
      <ce-xs-navbar226
        key="225"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsNavbar226', $event)"
        @secondary="handleSecondaryClick('XsNavbar226', $event)"
      >
        Компонент 226
      </ce-xs-navbar226>
      <ce-xs-sidebar227
        key="226"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsSidebar227', $event)"
        @secondary="handleSecondaryClick('XsSidebar227', $event)"
      >
        Компонент 227
      </ce-xs-sidebar227>
      <ce-xs-footer228
        key="227"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsFooter228', $event)"
        @secondary="handleSecondaryClick('XsFooter228', $event)"
      >
        Компонент 228
      </ce-xs-footer228>
      <ce-xs-header229
        key="228"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsHeader229', $event)"
        @secondary="handleSecondaryClick('XsHeader229', $event)"
      >
        Компонент 229
      </ce-xs-header229>
      <ce-xs-menu230
        key="229"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsMenu230', $event)"
        @secondary="handleSecondaryClick('XsMenu230', $event)"
      >
        Компонент 230
      </ce-xs-menu230>
      <ce-xs-panel231
        key="230"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsPanel231', $event)"
        @secondary="handleSecondaryClick('XsPanel231', $event)"
      >
        Компонент 231
      </ce-xs-panel231>
      <ce-xs-dialog232
        key="231"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsDialog232', $event)"
        @secondary="handleSecondaryClick('XsDialog232', $event)"
      >
        Компонент 232
      </ce-xs-dialog232>
      <ce-xs-toast233
        key="232"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsToast233', $event)"
        @secondary="handleSecondaryClick('XsToast233', $event)"
      >
        Компонент 233
      </ce-xs-toast233>
      <ce-xs-notification234
        key="233"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsNotification234', $event)"
        @secondary="handleSecondaryClick('XsNotification234', $event)"
      >
        Компонент 234
      </ce-xs-notification234>
      <ce-xs-popover235
        key="234"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsPopover235', $event)"
        @secondary="handleSecondaryClick('XsPopover235', $event)"
      >
        Компонент 235
      </ce-xs-popover235>
      <ce-xs-calendar236
        key="235"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsCalendar236', $event)"
        @secondary="handleSecondaryClick('XsCalendar236', $event)"
      >
        Компонент 236
      </ce-xs-calendar236>
      <ce-xs-date-picker237
        key="236"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsDatePicker237', $event)"
        @secondary="handleSecondaryClick('XsDatePicker237', $event)"
      >
        Компонент 237
      </ce-xs-date-picker237>
      <ce-xs-time-picker238
        key="237"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsTimePicker238', $event)"
        @secondary="handleSecondaryClick('XsTimePicker238', $event)"
      >
        Компонент 238
      </ce-xs-time-picker238>
      <ce-xs-color-picker239
        key="238"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsColorPicker239', $event)"
        @secondary="handleSecondaryClick('XsColorPicker239', $event)"
      >
        Компонент 239
      </ce-xs-color-picker239>
      <ce-xs-file-upload240
        key="239"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsFileUpload240', $event)"
        @secondary="handleSecondaryClick('XsFileUpload240', $event)"
      >
        Компонент 240
      </ce-xs-file-upload240>
      <ce-xs-rating241
        key="240"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsRating241', $event)"
        @secondary="handleSecondaryClick('XsRating241', $event)"
      >
        Компонент 241
      </ce-xs-rating241>
      <ce-xs-search242
        key="241"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsSearch242', $event)"
        @secondary="handleSecondaryClick('XsSearch242', $event)"
      >
        Компонент 242
      </ce-xs-search242>
      <ce-xs-filter243
        key="242"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsFilter243', $event)"
        @secondary="handleSecondaryClick('XsFilter243', $event)"
      >
        Компонент 243
      </ce-xs-filter243>
      <ce-xs-stepper244
        key="243"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsStepper244', $event)"
        @secondary="handleSecondaryClick('XsStepper244', $event)"
      >
        Компонент 244
      </ce-xs-stepper244>
      <ce-xs-timeline245
        key="244"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsTimeline245', $event)"
        @secondary="handleSecondaryClick('XsTimeline245', $event)"
      >
        Компонент 245
      </ce-xs-timeline245>
      <ce-xs-chart246
        key="245"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsChart246', $event)"
        @secondary="handleSecondaryClick('XsChart246', $event)"
      >
        Компонент 246
      </ce-xs-chart246>
      <ce-xs-grid247
        key="246"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsGrid247', $event)"
        @secondary="handleSecondaryClick('XsGrid247', $event)"
      >
        Компонент 247
      </ce-xs-grid247>
      <ce-xs-layout248
        key="247"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsLayout248', $event)"
        @secondary="handleSecondaryClick('XsLayout248', $event)"
      >
        Компонент 248
      </ce-xs-layout248>
      <ce-xs-container249
        key="248"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsContainer249', $event)"
        @secondary="handleSecondaryClick('XsContainer249', $event)"
      >
        Компонент 249
      </ce-xs-container249>
      <ce-xs-button250
        key="249"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsButton250', $event)"
        @secondary="handleSecondaryClick('XsButton250', $event)"
      >
        Компонент 250
      </ce-xs-button250>
      <ce-xs-input251
        key="250"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsInput251', $event)"
        @secondary="handleSecondaryClick('XsInput251', $event)"
      >
        Компонент 251
      </ce-xs-input251>
      <ce-xs-card252
        key="251"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsCard252', $event)"
        @secondary="handleSecondaryClick('XsCard252', $event)"
      >
        Компонент 252
      </ce-xs-card252>
      <ce-xs-modal253
        key="252"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsModal253', $event)"
        @secondary="handleSecondaryClick('XsModal253', $event)"
      >
        Компонент 253
      </ce-xs-modal253>
      <ce-xs-icon254
        key="253"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsIcon254', $event)"
        @secondary="handleSecondaryClick('XsIcon254', $event)"
      >
        Компонент 254
      </ce-xs-icon254>
      <ce-xs-badge255
        key="254"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsBadge255', $event)"
        @secondary="handleSecondaryClick('XsBadge255', $event)"
      >
        Компонент 255
      </ce-xs-badge255>
      <ce-xs-alert256
        key="255"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsAlert256', $event)"
        @secondary="handleSecondaryClick('XsAlert256', $event)"
      >
        Компонент 256
      </ce-xs-alert256>
      <ce-xs-avatar257
        key="256"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsAvatar257', $event)"
        @secondary="handleSecondaryClick('XsAvatar257', $event)"
      >
        Компонент 257
      </ce-xs-avatar257>
      <ce-xs-checkbox258
        key="257"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsCheckbox258', $event)"
        @secondary="handleSecondaryClick('XsCheckbox258', $event)"
      >
        Компонент 258
      </ce-xs-checkbox258>
      <ce-xs-radio259
        key="258"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsRadio259', $event)"
        @secondary="handleSecondaryClick('XsRadio259', $event)"
      >
        Компонент 259
      </ce-xs-radio259>
      <ce-xs-switch260
        key="259"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsSwitch260', $event)"
        @secondary="handleSecondaryClick('XsSwitch260', $event)"
      >
        Компонент 260
      </ce-xs-switch260>
      <ce-xs-slider261
        key="260"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsSlider261', $event)"
        @secondary="handleSecondaryClick('XsSlider261', $event)"
      >
        Компонент 261
      </ce-xs-slider261>
      <ce-xs-progress262
        key="261"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsProgress262', $event)"
        @secondary="handleSecondaryClick('XsProgress262', $event)"
      >
        Компонент 262
      </ce-xs-progress262>
      <ce-xs-tooltip263
        key="262"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsTooltip263', $event)"
        @secondary="handleSecondaryClick('XsTooltip263', $event)"
      >
        Компонент 263
      </ce-xs-tooltip263>
      <ce-xs-dropdown264
        key="263"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsDropdown264', $event)"
        @secondary="handleSecondaryClick('XsDropdown264', $event)"
      >
        Компонент 264
      </ce-xs-dropdown264>
      <ce-xs-list265
        key="264"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsList265', $event)"
        @secondary="handleSecondaryClick('XsList265', $event)"
      >
        Компонент 265
      </ce-xs-list265>
      <ce-xs-table266
        key="265"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsTable266', $event)"
        @secondary="handleSecondaryClick('XsTable266', $event)"
      >
        Компонент 266
      </ce-xs-table266>
      <ce-xs-tab267
        key="266"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsTab267', $event)"
        @secondary="handleSecondaryClick('XsTab267', $event)"
      >
        Компонент 267
      </ce-xs-tab267>
      <ce-xs-accordion268
        key="267"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsAccordion268', $event)"
        @secondary="handleSecondaryClick('XsAccordion268', $event)"
      >
        Компонент 268
      </ce-xs-accordion268>
      <ce-xs-carousel269
        key="268"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsCarousel269', $event)"
        @secondary="handleSecondaryClick('XsCarousel269', $event)"
      >
        Компонент 269
      </ce-xs-carousel269>
      <ce-xs-form270
        key="269"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsForm270', $event)"
        @secondary="handleSecondaryClick('XsForm270', $event)"
      >
        Компонент 270
      </ce-xs-form270>
      <ce-xs-select271
        key="270"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsSelect271', $event)"
        @secondary="handleSecondaryClick('XsSelect271', $event)"
      >
        Компонент 271
      </ce-xs-select271>
      <ce-xs-textarea272
        key="271"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsTextarea272', $event)"
        @secondary="handleSecondaryClick('XsTextarea272', $event)"
      >
        Компонент 272
      </ce-xs-textarea272>
      <ce-xs-spinner273
        key="272"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsSpinner273', $event)"
        @secondary="handleSecondaryClick('XsSpinner273', $event)"
      >
        Компонент 273
      </ce-xs-spinner273>
      <ce-xs-breadcrumb274
        key="273"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsBreadcrumb274', $event)"
        @secondary="handleSecondaryClick('XsBreadcrumb274', $event)"
      >
        Компонент 274
      </ce-xs-breadcrumb274>
      <ce-xs-pagination275
        key="274"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsPagination275', $event)"
        @secondary="handleSecondaryClick('XsPagination275', $event)"
      >
        Компонент 275
      </ce-xs-pagination275>
      <ce-xs-navbar276
        key="275"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsNavbar276', $event)"
        @secondary="handleSecondaryClick('XsNavbar276', $event)"
      >
        Компонент 276
      </ce-xs-navbar276>
      <ce-xs-sidebar277
        key="276"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsSidebar277', $event)"
        @secondary="handleSecondaryClick('XsSidebar277', $event)"
      >
        Компонент 277
      </ce-xs-sidebar277>
      <ce-xs-footer278
        key="277"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsFooter278', $event)"
        @secondary="handleSecondaryClick('XsFooter278', $event)"
      >
        Компонент 278
      </ce-xs-footer278>
      <ce-xs-header279
        key="278"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsHeader279', $event)"
        @secondary="handleSecondaryClick('XsHeader279', $event)"
      >
        Компонент 279
      </ce-xs-header279>
      <ce-xs-menu280
        key="279"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsMenu280', $event)"
        @secondary="handleSecondaryClick('XsMenu280', $event)"
      >
        Компонент 280
      </ce-xs-menu280>
      <ce-xs-panel281
        key="280"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsPanel281', $event)"
        @secondary="handleSecondaryClick('XsPanel281', $event)"
      >
        Компонент 281
      </ce-xs-panel281>
      <ce-xs-dialog282
        key="281"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsDialog282', $event)"
        @secondary="handleSecondaryClick('XsDialog282', $event)"
      >
        Компонент 282
      </ce-xs-dialog282>
      <ce-xs-toast283
        key="282"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsToast283', $event)"
        @secondary="handleSecondaryClick('XsToast283', $event)"
      >
        Компонент 283
      </ce-xs-toast283>
      <ce-xs-notification284
        key="283"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsNotification284', $event)"
        @secondary="handleSecondaryClick('XsNotification284', $event)"
      >
        Компонент 284
      </ce-xs-notification284>
      <ce-xs-popover285
        key="284"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsPopover285', $event)"
        @secondary="handleSecondaryClick('XsPopover285', $event)"
      >
        Компонент 285
      </ce-xs-popover285>
      <ce-xs-calendar286
        key="285"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsCalendar286', $event)"
        @secondary="handleSecondaryClick('XsCalendar286', $event)"
      >
        Компонент 286
      </ce-xs-calendar286>
      <ce-xs-date-picker287
        key="286"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsDatePicker287', $event)"
        @secondary="handleSecondaryClick('XsDatePicker287', $event)"
      >
        Компонент 287
      </ce-xs-date-picker287>
      <ce-xs-time-picker288
        key="287"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsTimePicker288', $event)"
        @secondary="handleSecondaryClick('XsTimePicker288', $event)"
      >
        Компонент 288
      </ce-xs-time-picker288>
      <ce-xs-color-picker289
        key="288"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsColorPicker289', $event)"
        @secondary="handleSecondaryClick('XsColorPicker289', $event)"
      >
        Компонент 289
      </ce-xs-color-picker289>
      <ce-xs-file-upload290
        key="289"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsFileUpload290', $event)"
        @secondary="handleSecondaryClick('XsFileUpload290', $event)"
      >
        Компонент 290
      </ce-xs-file-upload290>
      <ce-xs-rating291
        key="290"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('XsRating291', $event)"
        @secondary="handleSecondaryClick('XsRating291', $event)"
      >
        Компонент 291
      </ce-xs-rating291>
      <ce-xs-search292
        key="291"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('XsSearch292', $event)"
        @secondary="handleSecondaryClick('XsSearch292', $event)"
      >
        Компонент 292
      </ce-xs-search292>
      <ce-xs-filter293
        key="292"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('XsFilter293', $event)"
        @secondary="handleSecondaryClick('XsFilter293', $event)"
      >
        Компонент 293
      </ce-xs-filter293>
      <ce-xs-stepper294
        key="293"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('XsStepper294', $event)"
        @secondary="handleSecondaryClick('XsStepper294', $event)"
      >
        Компонент 294
      </ce-xs-stepper294>
      <ce-xs-timeline295
        key="294"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('XsTimeline295', $event)"
        @secondary="handleSecondaryClick('XsTimeline295', $event)"
      >
        Компонент 295
      </ce-xs-timeline295>
      <ce-xs-chart296
        key="295"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('XsChart296', $event)"
        @secondary="handleSecondaryClick('XsChart296', $event)"
      >
        Компонент 296
      </ce-xs-chart296>
      <ce-xs-grid297
        key="296"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('XsGrid297', $event)"
        @secondary="handleSecondaryClick('XsGrid297', $event)"
      >
        Компонент 297
      </ce-xs-grid297>
      <ce-xs-layout298
        key="297"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('XsLayout298', $event)"
        @secondary="handleSecondaryClick('XsLayout298', $event)"
      >
        Компонент 298
      </ce-xs-layout298>
      <ce-xs-container299
        key="298"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('XsContainer299', $event)"
        @secondary="handleSecondaryClick('XsContainer299', $event)"
      >
        Компонент 299
      </ce-xs-container299>
      <ce-xs-button300
        key="299"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('XsButton300', $event)"
        @secondary="handleSecondaryClick('XsButton300', $event)"
      >
        Компонент 300
      </ce-xs-button300>
      <ce-light-xs-input301
        key="300"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightXsInput301', $event)"
        @secondary="handleSecondaryClick('LightXsInput301', $event)"
      >
        Компонент 301
      </ce-light-xs-input301>
      <ce-light-xs-card302
        key="301"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightXsCard302', $event)"
        @secondary="handleSecondaryClick('LightXsCard302', $event)"
      >
        Компонент 302
      </ce-light-xs-card302>
      <ce-light-xs-modal303
        key="302"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightXsModal303', $event)"
        @secondary="handleSecondaryClick('LightXsModal303', $event)"
      >
        Компонент 303
      </ce-light-xs-modal303>
      <ce-light-xs-icon304
        key="303"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightXsIcon304', $event)"
        @secondary="handleSecondaryClick('LightXsIcon304', $event)"
      >
        Компонент 304
      </ce-light-xs-icon304>
      <ce-light-xs-badge305
        key="304"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightXsBadge305', $event)"
        @secondary="handleSecondaryClick('LightXsBadge305', $event)"
      >
        Компонент 305
      </ce-light-xs-badge305>
      <ce-light-xs-alert306
        key="305"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightXsAlert306', $event)"
        @secondary="handleSecondaryClick('LightXsAlert306', $event)"
      >
        Компонент 306
      </ce-light-xs-alert306>
      <ce-light-xs-avatar307
        key="306"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightXsAvatar307', $event)"
        @secondary="handleSecondaryClick('LightXsAvatar307', $event)"
      >
        Компонент 307
      </ce-light-xs-avatar307>
      <ce-light-xs-checkbox308
        key="307"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightXsCheckbox308', $event)"
        @secondary="handleSecondaryClick('LightXsCheckbox308', $event)"
      >
        Компонент 308
      </ce-light-xs-checkbox308>
      <ce-light-xs-radio309
        key="308"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightXsRadio309', $event)"
        @secondary="handleSecondaryClick('LightXsRadio309', $event)"
      >
        Компонент 309
      </ce-light-xs-radio309>
      <ce-light-xs-switch310
        key="309"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightXsSwitch310', $event)"
        @secondary="handleSecondaryClick('LightXsSwitch310', $event)"
      >
        Компонент 310
      </ce-light-xs-switch310>
      <ce-light-xs-slider311
        key="310"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightXsSlider311', $event)"
        @secondary="handleSecondaryClick('LightXsSlider311', $event)"
      >
        Компонент 311
      </ce-light-xs-slider311>
      <ce-light-xs-progress312
        key="311"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightXsProgress312', $event)"
        @secondary="handleSecondaryClick('LightXsProgress312', $event)"
      >
        Компонент 312
      </ce-light-xs-progress312>
      <ce-light-xs-tooltip313
        key="312"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightXsTooltip313', $event)"
        @secondary="handleSecondaryClick('LightXsTooltip313', $event)"
      >
        Компонент 313
      </ce-light-xs-tooltip313>
      <ce-light-xs-dropdown314
        key="313"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightXsDropdown314', $event)"
        @secondary="handleSecondaryClick('LightXsDropdown314', $event)"
      >
        Компонент 314
      </ce-light-xs-dropdown314>
      <ce-light-xs-list315
        key="314"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightXsList315', $event)"
        @secondary="handleSecondaryClick('LightXsList315', $event)"
      >
        Компонент 315
      </ce-light-xs-list315>
      <ce-light-xs-table316
        key="315"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightXsTable316', $event)"
        @secondary="handleSecondaryClick('LightXsTable316', $event)"
      >
        Компонент 316
      </ce-light-xs-table316>
      <ce-light-xs-tab317
        key="316"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightXsTab317', $event)"
        @secondary="handleSecondaryClick('LightXsTab317', $event)"
      >
        Компонент 317
      </ce-light-xs-tab317>
      <ce-light-xs-accordion318
        key="317"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightXsAccordion318', $event)"
        @secondary="handleSecondaryClick('LightXsAccordion318', $event)"
      >
        Компонент 318
      </ce-light-xs-accordion318>
      <ce-light-xs-carousel319
        key="318"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightXsCarousel319', $event)"
        @secondary="handleSecondaryClick('LightXsCarousel319', $event)"
      >
        Компонент 319
      </ce-light-xs-carousel319>
      <ce-light-xs-form320
        key="319"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightXsForm320', $event)"
        @secondary="handleSecondaryClick('LightXsForm320', $event)"
      >
        Компонент 320
      </ce-light-xs-form320>
      <ce-light-xs-select321
        key="320"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightXsSelect321', $event)"
        @secondary="handleSecondaryClick('LightXsSelect321', $event)"
      >
        Компонент 321
      </ce-light-xs-select321>
      <ce-light-xs-textarea322
        key="321"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightXsTextarea322', $event)"
        @secondary="handleSecondaryClick('LightXsTextarea322', $event)"
      >
        Компонент 322
      </ce-light-xs-textarea322>
      <ce-light-xs-spinner323
        key="322"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightXsSpinner323', $event)"
        @secondary="handleSecondaryClick('LightXsSpinner323', $event)"
      >
        Компонент 323
      </ce-light-xs-spinner323>
      <ce-light-xs-breadcrumb324
        key="323"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightXsBreadcrumb324', $event)"
        @secondary="handleSecondaryClick('LightXsBreadcrumb324', $event)"
      >
        Компонент 324
      </ce-light-xs-breadcrumb324>
      <ce-light-xs-pagination325
        key="324"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightXsPagination325', $event)"
        @secondary="handleSecondaryClick('LightXsPagination325', $event)"
      >
        Компонент 325
      </ce-light-xs-pagination325>
      <ce-light-xs-navbar326
        key="325"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightXsNavbar326', $event)"
        @secondary="handleSecondaryClick('LightXsNavbar326', $event)"
      >
        Компонент 326
      </ce-light-xs-navbar326>
      <ce-light-xs-sidebar327
        key="326"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightXsSidebar327', $event)"
        @secondary="handleSecondaryClick('LightXsSidebar327', $event)"
      >
        Компонент 327
      </ce-light-xs-sidebar327>
      <ce-light-xs-footer328
        key="327"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightXsFooter328', $event)"
        @secondary="handleSecondaryClick('LightXsFooter328', $event)"
      >
        Компонент 328
      </ce-light-xs-footer328>
      <ce-light-xs-header329
        key="328"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightXsHeader329', $event)"
        @secondary="handleSecondaryClick('LightXsHeader329', $event)"
      >
        Компонент 329
      </ce-light-xs-header329>
      <ce-light-xs-menu330
        key="329"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightXsMenu330', $event)"
        @secondary="handleSecondaryClick('LightXsMenu330', $event)"
      >
        Компонент 330
      </ce-light-xs-menu330>
      <ce-light-xs-panel331
        key="330"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightXsPanel331', $event)"
        @secondary="handleSecondaryClick('LightXsPanel331', $event)"
      >
        Компонент 331
      </ce-light-xs-panel331>
      <ce-light-xs-dialog332
        key="331"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightXsDialog332', $event)"
        @secondary="handleSecondaryClick('LightXsDialog332', $event)"
      >
        Компонент 332
      </ce-light-xs-dialog332>
      <ce-light-xs-toast333
        key="332"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightXsToast333', $event)"
        @secondary="handleSecondaryClick('LightXsToast333', $event)"
      >
        Компонент 333
      </ce-light-xs-toast333>
      <ce-light-xs-notification334
        key="333"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightXsNotification334', $event)"
        @secondary="handleSecondaryClick('LightXsNotification334', $event)"
      >
        Компонент 334
      </ce-light-xs-notification334>
      <ce-light-xs-popover335
        key="334"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightXsPopover335', $event)"
        @secondary="handleSecondaryClick('LightXsPopover335', $event)"
      >
        Компонент 335
      </ce-light-xs-popover335>
      <ce-light-xs-calendar336
        key="335"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightXsCalendar336', $event)"
        @secondary="handleSecondaryClick('LightXsCalendar336', $event)"
      >
        Компонент 336
      </ce-light-xs-calendar336>
      <ce-light-xs-date-picker337
        key="336"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightXsDatePicker337', $event)"
        @secondary="handleSecondaryClick('LightXsDatePicker337', $event)"
      >
        Компонент 337
      </ce-light-xs-date-picker337>
      <ce-light-xs-time-picker338
        key="337"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightXsTimePicker338', $event)"
        @secondary="handleSecondaryClick('LightXsTimePicker338', $event)"
      >
        Компонент 338
      </ce-light-xs-time-picker338>
      <ce-light-xs-color-picker339
        key="338"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightXsColorPicker339', $event)"
        @secondary="handleSecondaryClick('LightXsColorPicker339', $event)"
      >
        Компонент 339
      </ce-light-xs-color-picker339>
      <ce-light-xs-file-upload340
        key="339"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightXsFileUpload340', $event)"
        @secondary="handleSecondaryClick('LightXsFileUpload340', $event)"
      >
        Компонент 340
      </ce-light-xs-file-upload340>
      <ce-light-xs-rating341
        key="340"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightXsRating341', $event)"
        @secondary="handleSecondaryClick('LightXsRating341', $event)"
      >
        Компонент 341
      </ce-light-xs-rating341>
      <ce-light-xs-search342
        key="341"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightXsSearch342', $event)"
        @secondary="handleSecondaryClick('LightXsSearch342', $event)"
      >
        Компонент 342
      </ce-light-xs-search342>
      <ce-light-xs-filter343
        key="342"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightXsFilter343', $event)"
        @secondary="handleSecondaryClick('LightXsFilter343', $event)"
      >
        Компонент 343
      </ce-light-xs-filter343>
      <ce-light-xs-stepper344
        key="343"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightXsStepper344', $event)"
        @secondary="handleSecondaryClick('LightXsStepper344', $event)"
      >
        Компонент 344
      </ce-light-xs-stepper344>
      <ce-light-xs-timeline345
        key="344"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightXsTimeline345', $event)"
        @secondary="handleSecondaryClick('LightXsTimeline345', $event)"
      >
        Компонент 345
      </ce-light-xs-timeline345>
      <ce-light-xs-chart346
        key="345"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightXsChart346', $event)"
        @secondary="handleSecondaryClick('LightXsChart346', $event)"
      >
        Компонент 346
      </ce-light-xs-chart346>
      <ce-light-xs-grid347
        key="346"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightXsGrid347', $event)"
        @secondary="handleSecondaryClick('LightXsGrid347', $event)"
      >
        Компонент 347
      </ce-light-xs-grid347>
      <ce-light-xs-layout348
        key="347"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightXsLayout348', $event)"
        @secondary="handleSecondaryClick('LightXsLayout348', $event)"
      >
        Компонент 348
      </ce-light-xs-layout348>
      <ce-light-xs-container349
        key="348"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightXsContainer349', $event)"
        @secondary="handleSecondaryClick('LightXsContainer349', $event)"
      >
        Компонент 349
      </ce-light-xs-container349>
      <ce-dark-xs-button350
        key="349"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DarkXsButton350', $event)"
        @secondary="handleSecondaryClick('DarkXsButton350', $event)"
      >
        Компонент 350
      </ce-dark-xs-button350>
      <ce-dark-xs-input351
        key="350"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DarkXsInput351', $event)"
        @secondary="handleSecondaryClick('DarkXsInput351', $event)"
      >
        Компонент 351
      </ce-dark-xs-input351>
      <ce-dark-xs-card352
        key="351"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DarkXsCard352', $event)"
        @secondary="handleSecondaryClick('DarkXsCard352', $event)"
      >
        Компонент 352
      </ce-dark-xs-card352>
      <ce-dark-xs-modal353
        key="352"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DarkXsModal353', $event)"
        @secondary="handleSecondaryClick('DarkXsModal353', $event)"
      >
        Компонент 353
      </ce-dark-xs-modal353>
      <ce-dark-xs-icon354
        key="353"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DarkXsIcon354', $event)"
        @secondary="handleSecondaryClick('DarkXsIcon354', $event)"
      >
        Компонент 354
      </ce-dark-xs-icon354>
      <ce-dark-xs-badge355
        key="354"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DarkXsBadge355', $event)"
        @secondary="handleSecondaryClick('DarkXsBadge355', $event)"
      >
        Компонент 355
      </ce-dark-xs-badge355>
      <ce-dark-xs-alert356
        key="355"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DarkXsAlert356', $event)"
        @secondary="handleSecondaryClick('DarkXsAlert356', $event)"
      >
        Компонент 356
      </ce-dark-xs-alert356>
      <ce-dark-xs-avatar357
        key="356"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DarkXsAvatar357', $event)"
        @secondary="handleSecondaryClick('DarkXsAvatar357', $event)"
      >
        Компонент 357
      </ce-dark-xs-avatar357>
      <ce-dark-xs-checkbox358
        key="357"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DarkXsCheckbox358', $event)"
        @secondary="handleSecondaryClick('DarkXsCheckbox358', $event)"
      >
        Компонент 358
      </ce-dark-xs-checkbox358>
      <ce-dark-xs-radio359
        key="358"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DarkXsRadio359', $event)"
        @secondary="handleSecondaryClick('DarkXsRadio359', $event)"
      >
        Компонент 359
      </ce-dark-xs-radio359>
      <ce-dark-xs-switch360
        key="359"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DarkXsSwitch360', $event)"
        @secondary="handleSecondaryClick('DarkXsSwitch360', $event)"
      >
        Компонент 360
      </ce-dark-xs-switch360>
      <ce-dark-xs-slider361
        key="360"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DarkXsSlider361', $event)"
        @secondary="handleSecondaryClick('DarkXsSlider361', $event)"
      >
        Компонент 361
      </ce-dark-xs-slider361>
      <ce-dark-xs-progress362
        key="361"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DarkXsProgress362', $event)"
        @secondary="handleSecondaryClick('DarkXsProgress362', $event)"
      >
        Компонент 362
      </ce-dark-xs-progress362>
      <ce-dark-xs-tooltip363
        key="362"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DarkXsTooltip363', $event)"
        @secondary="handleSecondaryClick('DarkXsTooltip363', $event)"
      >
        Компонент 363
      </ce-dark-xs-tooltip363>
      <ce-dark-xs-dropdown364
        key="363"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DarkXsDropdown364', $event)"
        @secondary="handleSecondaryClick('DarkXsDropdown364', $event)"
      >
        Компонент 364
      </ce-dark-xs-dropdown364>
      <ce-dark-xs-list365
        key="364"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DarkXsList365', $event)"
        @secondary="handleSecondaryClick('DarkXsList365', $event)"
      >
        Компонент 365
      </ce-dark-xs-list365>
      <ce-dark-xs-table366
        key="365"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DarkXsTable366', $event)"
        @secondary="handleSecondaryClick('DarkXsTable366', $event)"
      >
        Компонент 366
      </ce-dark-xs-table366>
      <ce-dark-xs-tab367
        key="366"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DarkXsTab367', $event)"
        @secondary="handleSecondaryClick('DarkXsTab367', $event)"
      >
        Компонент 367
      </ce-dark-xs-tab367>
      <ce-dark-xs-accordion368
        key="367"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DarkXsAccordion368', $event)"
        @secondary="handleSecondaryClick('DarkXsAccordion368', $event)"
      >
        Компонент 368
      </ce-dark-xs-accordion368>
      <ce-dark-xs-carousel369
        key="368"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DarkXsCarousel369', $event)"
        @secondary="handleSecondaryClick('DarkXsCarousel369', $event)"
      >
        Компонент 369
      </ce-dark-xs-carousel369>
      <ce-dark-xs-form370
        key="369"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DarkXsForm370', $event)"
        @secondary="handleSecondaryClick('DarkXsForm370', $event)"
      >
        Компонент 370
      </ce-dark-xs-form370>
      <ce-dark-xs-select371
        key="370"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DarkXsSelect371', $event)"
        @secondary="handleSecondaryClick('DarkXsSelect371', $event)"
      >
        Компонент 371
      </ce-dark-xs-select371>
      <ce-dark-xs-textarea372
        key="371"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DarkXsTextarea372', $event)"
        @secondary="handleSecondaryClick('DarkXsTextarea372', $event)"
      >
        Компонент 372
      </ce-dark-xs-textarea372>
      <ce-dark-xs-spinner373
        key="372"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DarkXsSpinner373', $event)"
        @secondary="handleSecondaryClick('DarkXsSpinner373', $event)"
      >
        Компонент 373
      </ce-dark-xs-spinner373>
      <ce-dark-xs-breadcrumb374
        key="373"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DarkXsBreadcrumb374', $event)"
        @secondary="handleSecondaryClick('DarkXsBreadcrumb374', $event)"
      >
        Компонент 374
      </ce-dark-xs-breadcrumb374>
      <ce-dark-xs-pagination375
        key="374"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DarkXsPagination375', $event)"
        @secondary="handleSecondaryClick('DarkXsPagination375', $event)"
      >
        Компонент 375
      </ce-dark-xs-pagination375>
      <ce-dark-xs-navbar376
        key="375"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DarkXsNavbar376', $event)"
        @secondary="handleSecondaryClick('DarkXsNavbar376', $event)"
      >
        Компонент 376
      </ce-dark-xs-navbar376>
      <ce-dark-xs-sidebar377
        key="376"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DarkXsSidebar377', $event)"
        @secondary="handleSecondaryClick('DarkXsSidebar377', $event)"
      >
        Компонент 377
      </ce-dark-xs-sidebar377>
      <ce-dark-xs-footer378
        key="377"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DarkXsFooter378', $event)"
        @secondary="handleSecondaryClick('DarkXsFooter378', $event)"
      >
        Компонент 378
      </ce-dark-xs-footer378>
      <ce-dark-xs-header379
        key="378"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DarkXsHeader379', $event)"
        @secondary="handleSecondaryClick('DarkXsHeader379', $event)"
      >
        Компонент 379
      </ce-dark-xs-header379>
      <ce-dark-xs-menu380
        key="379"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DarkXsMenu380', $event)"
        @secondary="handleSecondaryClick('DarkXsMenu380', $event)"
      >
        Компонент 380
      </ce-dark-xs-menu380>
      <ce-dark-xs-panel381
        key="380"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DarkXsPanel381', $event)"
        @secondary="handleSecondaryClick('DarkXsPanel381', $event)"
      >
        Компонент 381
      </ce-dark-xs-panel381>
      <ce-dark-xs-dialog382
        key="381"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DarkXsDialog382', $event)"
        @secondary="handleSecondaryClick('DarkXsDialog382', $event)"
      >
        Компонент 382
      </ce-dark-xs-dialog382>
      <ce-dark-xs-toast383
        key="382"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DarkXsToast383', $event)"
        @secondary="handleSecondaryClick('DarkXsToast383', $event)"
      >
        Компонент 383
      </ce-dark-xs-toast383>
      <ce-dark-xs-notification384
        key="383"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DarkXsNotification384', $event)"
        @secondary="handleSecondaryClick('DarkXsNotification384', $event)"
      >
        Компонент 384
      </ce-dark-xs-notification384>
      <ce-dark-xs-popover385
        key="384"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DarkXsPopover385', $event)"
        @secondary="handleSecondaryClick('DarkXsPopover385', $event)"
      >
        Компонент 385
      </ce-dark-xs-popover385>
      <ce-dark-xs-calendar386
        key="385"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DarkXsCalendar386', $event)"
        @secondary="handleSecondaryClick('DarkXsCalendar386', $event)"
      >
        Компонент 386
      </ce-dark-xs-calendar386>
      <ce-dark-xs-date-picker387
        key="386"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DarkXsDatePicker387', $event)"
        @secondary="handleSecondaryClick('DarkXsDatePicker387', $event)"
      >
        Компонент 387
      </ce-dark-xs-date-picker387>
      <ce-dark-xs-time-picker388
        key="387"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DarkXsTimePicker388', $event)"
        @secondary="handleSecondaryClick('DarkXsTimePicker388', $event)"
      >
        Компонент 388
      </ce-dark-xs-time-picker388>
      <ce-dark-xs-color-picker389
        key="388"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DarkXsColorPicker389', $event)"
        @secondary="handleSecondaryClick('DarkXsColorPicker389', $event)"
      >
        Компонент 389
      </ce-dark-xs-color-picker389>
      <ce-dark-xs-file-upload390
        key="389"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DarkXsFileUpload390', $event)"
        @secondary="handleSecondaryClick('DarkXsFileUpload390', $event)"
      >
        Компонент 390
      </ce-dark-xs-file-upload390>
      <ce-dark-xs-rating391
        key="390"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DarkXsRating391', $event)"
        @secondary="handleSecondaryClick('DarkXsRating391', $event)"
      >
        Компонент 391
      </ce-dark-xs-rating391>
      <ce-dark-xs-search392
        key="391"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DarkXsSearch392', $event)"
        @secondary="handleSecondaryClick('DarkXsSearch392', $event)"
      >
        Компонент 392
      </ce-dark-xs-search392>
      <ce-dark-xs-filter393
        key="392"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DarkXsFilter393', $event)"
        @secondary="handleSecondaryClick('DarkXsFilter393', $event)"
      >
        Компонент 393
      </ce-dark-xs-filter393>
      <ce-dark-xs-stepper394
        key="393"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DarkXsStepper394', $event)"
        @secondary="handleSecondaryClick('DarkXsStepper394', $event)"
      >
        Компонент 394
      </ce-dark-xs-stepper394>
      <ce-dark-xs-timeline395
        key="394"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DarkXsTimeline395', $event)"
        @secondary="handleSecondaryClick('DarkXsTimeline395', $event)"
      >
        Компонент 395
      </ce-dark-xs-timeline395>
      <ce-dark-xs-chart396
        key="395"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DarkXsChart396', $event)"
        @secondary="handleSecondaryClick('DarkXsChart396', $event)"
      >
        Компонент 396
      </ce-dark-xs-chart396>
      <ce-dark-xs-grid397
        key="396"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DarkXsGrid397', $event)"
        @secondary="handleSecondaryClick('DarkXsGrid397', $event)"
      >
        Компонент 397
      </ce-dark-xs-grid397>
      <ce-dark-xs-layout398
        key="397"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DarkXsLayout398', $event)"
        @secondary="handleSecondaryClick('DarkXsLayout398', $event)"
      >
        Компонент 398
      </ce-dark-xs-layout398>
      <ce-dark-xs-container399
        key="398"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DarkXsContainer399', $event)"
        @secondary="handleSecondaryClick('DarkXsContainer399', $event)"
      >
        Компонент 399
      </ce-dark-xs-container399>
      <ce-primary-sm-button400
        key="399"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmButton400', $event)"
        @secondary="handleSecondaryClick('PrimarySmButton400', $event)"
      >
        Компонент 400
      </ce-primary-sm-button400>
      <ce-primary-sm-input401
        key="400"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmInput401', $event)"
        @secondary="handleSecondaryClick('PrimarySmInput401', $event)"
      >
        Компонент 401
      </ce-primary-sm-input401>
      <ce-primary-sm-card402
        key="401"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmCard402', $event)"
        @secondary="handleSecondaryClick('PrimarySmCard402', $event)"
      >
        Компонент 402
      </ce-primary-sm-card402>
      <ce-primary-sm-modal403
        key="402"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmModal403', $event)"
        @secondary="handleSecondaryClick('PrimarySmModal403', $event)"
      >
        Компонент 403
      </ce-primary-sm-modal403>
      <ce-primary-sm-icon404
        key="403"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmIcon404', $event)"
        @secondary="handleSecondaryClick('PrimarySmIcon404', $event)"
      >
        Компонент 404
      </ce-primary-sm-icon404>
      <ce-primary-sm-badge405
        key="404"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmBadge405', $event)"
        @secondary="handleSecondaryClick('PrimarySmBadge405', $event)"
      >
        Компонент 405
      </ce-primary-sm-badge405>
      <ce-primary-sm-alert406
        key="405"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmAlert406', $event)"
        @secondary="handleSecondaryClick('PrimarySmAlert406', $event)"
      >
        Компонент 406
      </ce-primary-sm-alert406>
      <ce-primary-sm-avatar407
        key="406"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmAvatar407', $event)"
        @secondary="handleSecondaryClick('PrimarySmAvatar407', $event)"
      >
        Компонент 407
      </ce-primary-sm-avatar407>
      <ce-primary-sm-checkbox408
        key="407"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmCheckbox408', $event)"
        @secondary="handleSecondaryClick('PrimarySmCheckbox408', $event)"
      >
        Компонент 408
      </ce-primary-sm-checkbox408>
      <ce-primary-sm-radio409
        key="408"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmRadio409', $event)"
        @secondary="handleSecondaryClick('PrimarySmRadio409', $event)"
      >
        Компонент 409
      </ce-primary-sm-radio409>
      <ce-primary-sm-switch410
        key="409"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmSwitch410', $event)"
        @secondary="handleSecondaryClick('PrimarySmSwitch410', $event)"
      >
        Компонент 410
      </ce-primary-sm-switch410>
      <ce-primary-sm-slider411
        key="410"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmSlider411', $event)"
        @secondary="handleSecondaryClick('PrimarySmSlider411', $event)"
      >
        Компонент 411
      </ce-primary-sm-slider411>
      <ce-primary-sm-progress412
        key="411"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmProgress412', $event)"
        @secondary="handleSecondaryClick('PrimarySmProgress412', $event)"
      >
        Компонент 412
      </ce-primary-sm-progress412>
      <ce-primary-sm-tooltip413
        key="412"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmTooltip413', $event)"
        @secondary="handleSecondaryClick('PrimarySmTooltip413', $event)"
      >
        Компонент 413
      </ce-primary-sm-tooltip413>
      <ce-primary-sm-dropdown414
        key="413"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmDropdown414', $event)"
        @secondary="handleSecondaryClick('PrimarySmDropdown414', $event)"
      >
        Компонент 414
      </ce-primary-sm-dropdown414>
      <ce-primary-sm-list415
        key="414"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmList415', $event)"
        @secondary="handleSecondaryClick('PrimarySmList415', $event)"
      >
        Компонент 415
      </ce-primary-sm-list415>
      <ce-primary-sm-table416
        key="415"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmTable416', $event)"
        @secondary="handleSecondaryClick('PrimarySmTable416', $event)"
      >
        Компонент 416
      </ce-primary-sm-table416>
      <ce-primary-sm-tab417
        key="416"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmTab417', $event)"
        @secondary="handleSecondaryClick('PrimarySmTab417', $event)"
      >
        Компонент 417
      </ce-primary-sm-tab417>
      <ce-primary-sm-accordion418
        key="417"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmAccordion418', $event)"
        @secondary="handleSecondaryClick('PrimarySmAccordion418', $event)"
      >
        Компонент 418
      </ce-primary-sm-accordion418>
      <ce-primary-sm-carousel419
        key="418"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmCarousel419', $event)"
        @secondary="handleSecondaryClick('PrimarySmCarousel419', $event)"
      >
        Компонент 419
      </ce-primary-sm-carousel419>
      <ce-primary-sm-form420
        key="419"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmForm420', $event)"
        @secondary="handleSecondaryClick('PrimarySmForm420', $event)"
      >
        Компонент 420
      </ce-primary-sm-form420>
      <ce-primary-sm-select421
        key="420"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmSelect421', $event)"
        @secondary="handleSecondaryClick('PrimarySmSelect421', $event)"
      >
        Компонент 421
      </ce-primary-sm-select421>
      <ce-primary-sm-textarea422
        key="421"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmTextarea422', $event)"
        @secondary="handleSecondaryClick('PrimarySmTextarea422', $event)"
      >
        Компонент 422
      </ce-primary-sm-textarea422>
      <ce-primary-sm-spinner423
        key="422"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmSpinner423', $event)"
        @secondary="handleSecondaryClick('PrimarySmSpinner423', $event)"
      >
        Компонент 423
      </ce-primary-sm-spinner423>
      <ce-primary-sm-breadcrumb424
        key="423"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmBreadcrumb424', $event)"
        @secondary="handleSecondaryClick('PrimarySmBreadcrumb424', $event)"
      >
        Компонент 424
      </ce-primary-sm-breadcrumb424>
      <ce-primary-sm-pagination425
        key="424"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmPagination425', $event)"
        @secondary="handleSecondaryClick('PrimarySmPagination425', $event)"
      >
        Компонент 425
      </ce-primary-sm-pagination425>
      <ce-primary-sm-navbar426
        key="425"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmNavbar426', $event)"
        @secondary="handleSecondaryClick('PrimarySmNavbar426', $event)"
      >
        Компонент 426
      </ce-primary-sm-navbar426>
      <ce-primary-sm-sidebar427
        key="426"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmSidebar427', $event)"
        @secondary="handleSecondaryClick('PrimarySmSidebar427', $event)"
      >
        Компонент 427
      </ce-primary-sm-sidebar427>
      <ce-primary-sm-footer428
        key="427"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmFooter428', $event)"
        @secondary="handleSecondaryClick('PrimarySmFooter428', $event)"
      >
        Компонент 428
      </ce-primary-sm-footer428>
      <ce-primary-sm-header429
        key="428"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmHeader429', $event)"
        @secondary="handleSecondaryClick('PrimarySmHeader429', $event)"
      >
        Компонент 429
      </ce-primary-sm-header429>
      <ce-primary-sm-menu430
        key="429"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmMenu430', $event)"
        @secondary="handleSecondaryClick('PrimarySmMenu430', $event)"
      >
        Компонент 430
      </ce-primary-sm-menu430>
      <ce-primary-sm-panel431
        key="430"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmPanel431', $event)"
        @secondary="handleSecondaryClick('PrimarySmPanel431', $event)"
      >
        Компонент 431
      </ce-primary-sm-panel431>
      <ce-primary-sm-dialog432
        key="431"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmDialog432', $event)"
        @secondary="handleSecondaryClick('PrimarySmDialog432', $event)"
      >
        Компонент 432
      </ce-primary-sm-dialog432>
      <ce-primary-sm-toast433
        key="432"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmToast433', $event)"
        @secondary="handleSecondaryClick('PrimarySmToast433', $event)"
      >
        Компонент 433
      </ce-primary-sm-toast433>
      <ce-primary-sm-notification434
        key="433"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmNotification434', $event)"
        @secondary="handleSecondaryClick('PrimarySmNotification434', $event)"
      >
        Компонент 434
      </ce-primary-sm-notification434>
      <ce-primary-sm-popover435
        key="434"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmPopover435', $event)"
        @secondary="handleSecondaryClick('PrimarySmPopover435', $event)"
      >
        Компонент 435
      </ce-primary-sm-popover435>
      <ce-primary-sm-calendar436
        key="435"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmCalendar436', $event)"
        @secondary="handleSecondaryClick('PrimarySmCalendar436', $event)"
      >
        Компонент 436
      </ce-primary-sm-calendar436>
      <ce-primary-sm-date-picker437
        key="436"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmDatePicker437', $event)"
        @secondary="handleSecondaryClick('PrimarySmDatePicker437', $event)"
      >
        Компонент 437
      </ce-primary-sm-date-picker437>
      <ce-primary-sm-time-picker438
        key="437"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmTimePicker438', $event)"
        @secondary="handleSecondaryClick('PrimarySmTimePicker438', $event)"
      >
        Компонент 438
      </ce-primary-sm-time-picker438>
      <ce-primary-sm-color-picker439
        key="438"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmColorPicker439', $event)"
        @secondary="handleSecondaryClick('PrimarySmColorPicker439', $event)"
      >
        Компонент 439
      </ce-primary-sm-color-picker439>
      <ce-primary-sm-file-upload440
        key="439"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmFileUpload440', $event)"
        @secondary="handleSecondaryClick('PrimarySmFileUpload440', $event)"
      >
        Компонент 440
      </ce-primary-sm-file-upload440>
      <ce-primary-sm-rating441
        key="440"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmRating441', $event)"
        @secondary="handleSecondaryClick('PrimarySmRating441', $event)"
      >
        Компонент 441
      </ce-primary-sm-rating441>
      <ce-primary-sm-search442
        key="441"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmSearch442', $event)"
        @secondary="handleSecondaryClick('PrimarySmSearch442', $event)"
      >
        Компонент 442
      </ce-primary-sm-search442>
      <ce-primary-sm-filter443
        key="442"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmFilter443', $event)"
        @secondary="handleSecondaryClick('PrimarySmFilter443', $event)"
      >
        Компонент 443
      </ce-primary-sm-filter443>
      <ce-primary-sm-stepper444
        key="443"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmStepper444', $event)"
        @secondary="handleSecondaryClick('PrimarySmStepper444', $event)"
      >
        Компонент 444
      </ce-primary-sm-stepper444>
      <ce-primary-sm-timeline445
        key="444"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmTimeline445', $event)"
        @secondary="handleSecondaryClick('PrimarySmTimeline445', $event)"
      >
        Компонент 445
      </ce-primary-sm-timeline445>
      <ce-primary-sm-chart446
        key="445"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmChart446', $event)"
        @secondary="handleSecondaryClick('PrimarySmChart446', $event)"
      >
        Компонент 446
      </ce-primary-sm-chart446>
      <ce-primary-sm-grid447
        key="446"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmGrid447', $event)"
        @secondary="handleSecondaryClick('PrimarySmGrid447', $event)"
      >
        Компонент 447
      </ce-primary-sm-grid447>
      <ce-primary-sm-layout448
        key="447"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('PrimarySmLayout448', $event)"
        @secondary="handleSecondaryClick('PrimarySmLayout448', $event)"
      >
        Компонент 448
      </ce-primary-sm-layout448>
      <ce-primary-sm-container449
        key="448"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('PrimarySmContainer449', $event)"
        @secondary="handleSecondaryClick('PrimarySmContainer449', $event)"
      >
        Компонент 449
      </ce-primary-sm-container449>
      <ce-secondary-sm-button450
        key="449"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmButton450', $event)"
        @secondary="handleSecondaryClick('SecondarySmButton450', $event)"
      >
        Компонент 450
      </ce-secondary-sm-button450>
      <ce-secondary-sm-input451
        key="450"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmInput451', $event)"
        @secondary="handleSecondaryClick('SecondarySmInput451', $event)"
      >
        Компонент 451
      </ce-secondary-sm-input451>
      <ce-secondary-sm-card452
        key="451"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmCard452', $event)"
        @secondary="handleSecondaryClick('SecondarySmCard452', $event)"
      >
        Компонент 452
      </ce-secondary-sm-card452>
      <ce-secondary-sm-modal453
        key="452"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmModal453', $event)"
        @secondary="handleSecondaryClick('SecondarySmModal453', $event)"
      >
        Компонент 453
      </ce-secondary-sm-modal453>
      <ce-secondary-sm-icon454
        key="453"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmIcon454', $event)"
        @secondary="handleSecondaryClick('SecondarySmIcon454', $event)"
      >
        Компонент 454
      </ce-secondary-sm-icon454>
      <ce-secondary-sm-badge455
        key="454"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmBadge455', $event)"
        @secondary="handleSecondaryClick('SecondarySmBadge455', $event)"
      >
        Компонент 455
      </ce-secondary-sm-badge455>
      <ce-secondary-sm-alert456
        key="455"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmAlert456', $event)"
        @secondary="handleSecondaryClick('SecondarySmAlert456', $event)"
      >
        Компонент 456
      </ce-secondary-sm-alert456>
      <ce-secondary-sm-avatar457
        key="456"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmAvatar457', $event)"
        @secondary="handleSecondaryClick('SecondarySmAvatar457', $event)"
      >
        Компонент 457
      </ce-secondary-sm-avatar457>
      <ce-secondary-sm-checkbox458
        key="457"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmCheckbox458', $event)"
        @secondary="handleSecondaryClick('SecondarySmCheckbox458', $event)"
      >
        Компонент 458
      </ce-secondary-sm-checkbox458>
      <ce-secondary-sm-radio459
        key="458"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmRadio459', $event)"
        @secondary="handleSecondaryClick('SecondarySmRadio459', $event)"
      >
        Компонент 459
      </ce-secondary-sm-radio459>
      <ce-secondary-sm-switch460
        key="459"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmSwitch460', $event)"
        @secondary="handleSecondaryClick('SecondarySmSwitch460', $event)"
      >
        Компонент 460
      </ce-secondary-sm-switch460>
      <ce-secondary-sm-slider461
        key="460"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmSlider461', $event)"
        @secondary="handleSecondaryClick('SecondarySmSlider461', $event)"
      >
        Компонент 461
      </ce-secondary-sm-slider461>
      <ce-secondary-sm-progress462
        key="461"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmProgress462', $event)"
        @secondary="handleSecondaryClick('SecondarySmProgress462', $event)"
      >
        Компонент 462
      </ce-secondary-sm-progress462>
      <ce-secondary-sm-tooltip463
        key="462"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmTooltip463', $event)"
        @secondary="handleSecondaryClick('SecondarySmTooltip463', $event)"
      >
        Компонент 463
      </ce-secondary-sm-tooltip463>
      <ce-secondary-sm-dropdown464
        key="463"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmDropdown464', $event)"
        @secondary="handleSecondaryClick('SecondarySmDropdown464', $event)"
      >
        Компонент 464
      </ce-secondary-sm-dropdown464>
      <ce-secondary-sm-list465
        key="464"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmList465', $event)"
        @secondary="handleSecondaryClick('SecondarySmList465', $event)"
      >
        Компонент 465
      </ce-secondary-sm-list465>
      <ce-secondary-sm-table466
        key="465"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmTable466', $event)"
        @secondary="handleSecondaryClick('SecondarySmTable466', $event)"
      >
        Компонент 466
      </ce-secondary-sm-table466>
      <ce-secondary-sm-tab467
        key="466"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmTab467', $event)"
        @secondary="handleSecondaryClick('SecondarySmTab467', $event)"
      >
        Компонент 467
      </ce-secondary-sm-tab467>
      <ce-secondary-sm-accordion468
        key="467"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmAccordion468', $event)"
        @secondary="handleSecondaryClick('SecondarySmAccordion468', $event)"
      >
        Компонент 468
      </ce-secondary-sm-accordion468>
      <ce-secondary-sm-carousel469
        key="468"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmCarousel469', $event)"
        @secondary="handleSecondaryClick('SecondarySmCarousel469', $event)"
      >
        Компонент 469
      </ce-secondary-sm-carousel469>
      <ce-secondary-sm-form470
        key="469"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmForm470', $event)"
        @secondary="handleSecondaryClick('SecondarySmForm470', $event)"
      >
        Компонент 470
      </ce-secondary-sm-form470>
      <ce-secondary-sm-select471
        key="470"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmSelect471', $event)"
        @secondary="handleSecondaryClick('SecondarySmSelect471', $event)"
      >
        Компонент 471
      </ce-secondary-sm-select471>
      <ce-secondary-sm-textarea472
        key="471"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmTextarea472', $event)"
        @secondary="handleSecondaryClick('SecondarySmTextarea472', $event)"
      >
        Компонент 472
      </ce-secondary-sm-textarea472>
      <ce-secondary-sm-spinner473
        key="472"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmSpinner473', $event)"
        @secondary="handleSecondaryClick('SecondarySmSpinner473', $event)"
      >
        Компонент 473
      </ce-secondary-sm-spinner473>
      <ce-secondary-sm-breadcrumb474
        key="473"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmBreadcrumb474', $event)"
        @secondary="handleSecondaryClick('SecondarySmBreadcrumb474', $event)"
      >
        Компонент 474
      </ce-secondary-sm-breadcrumb474>
      <ce-secondary-sm-pagination475
        key="474"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmPagination475', $event)"
        @secondary="handleSecondaryClick('SecondarySmPagination475', $event)"
      >
        Компонент 475
      </ce-secondary-sm-pagination475>
      <ce-secondary-sm-navbar476
        key="475"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmNavbar476', $event)"
        @secondary="handleSecondaryClick('SecondarySmNavbar476', $event)"
      >
        Компонент 476
      </ce-secondary-sm-navbar476>
      <ce-secondary-sm-sidebar477
        key="476"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmSidebar477', $event)"
        @secondary="handleSecondaryClick('SecondarySmSidebar477', $event)"
      >
        Компонент 477
      </ce-secondary-sm-sidebar477>
      <ce-secondary-sm-footer478
        key="477"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmFooter478', $event)"
        @secondary="handleSecondaryClick('SecondarySmFooter478', $event)"
      >
        Компонент 478
      </ce-secondary-sm-footer478>
      <ce-secondary-sm-header479
        key="478"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmHeader479', $event)"
        @secondary="handleSecondaryClick('SecondarySmHeader479', $event)"
      >
        Компонент 479
      </ce-secondary-sm-header479>
      <ce-secondary-sm-menu480
        key="479"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmMenu480', $event)"
        @secondary="handleSecondaryClick('SecondarySmMenu480', $event)"
      >
        Компонент 480
      </ce-secondary-sm-menu480>
      <ce-secondary-sm-panel481
        key="480"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmPanel481', $event)"
        @secondary="handleSecondaryClick('SecondarySmPanel481', $event)"
      >
        Компонент 481
      </ce-secondary-sm-panel481>
      <ce-secondary-sm-dialog482
        key="481"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmDialog482', $event)"
        @secondary="handleSecondaryClick('SecondarySmDialog482', $event)"
      >
        Компонент 482
      </ce-secondary-sm-dialog482>
      <ce-secondary-sm-toast483
        key="482"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmToast483', $event)"
        @secondary="handleSecondaryClick('SecondarySmToast483', $event)"
      >
        Компонент 483
      </ce-secondary-sm-toast483>
      <ce-secondary-sm-notification484
        key="483"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmNotification484', $event)"
        @secondary="handleSecondaryClick('SecondarySmNotification484', $event)"
      >
        Компонент 484
      </ce-secondary-sm-notification484>
      <ce-secondary-sm-popover485
        key="484"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmPopover485', $event)"
        @secondary="handleSecondaryClick('SecondarySmPopover485', $event)"
      >
        Компонент 485
      </ce-secondary-sm-popover485>
      <ce-secondary-sm-calendar486
        key="485"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmCalendar486', $event)"
        @secondary="handleSecondaryClick('SecondarySmCalendar486', $event)"
      >
        Компонент 486
      </ce-secondary-sm-calendar486>
      <ce-secondary-sm-date-picker487
        key="486"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmDatePicker487', $event)"
        @secondary="handleSecondaryClick('SecondarySmDatePicker487', $event)"
      >
        Компонент 487
      </ce-secondary-sm-date-picker487>
      <ce-secondary-sm-time-picker488
        key="487"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmTimePicker488', $event)"
        @secondary="handleSecondaryClick('SecondarySmTimePicker488', $event)"
      >
        Компонент 488
      </ce-secondary-sm-time-picker488>
      <ce-secondary-sm-color-picker489
        key="488"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmColorPicker489', $event)"
        @secondary="handleSecondaryClick('SecondarySmColorPicker489', $event)"
      >
        Компонент 489
      </ce-secondary-sm-color-picker489>
      <ce-secondary-sm-file-upload490
        key="489"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmFileUpload490', $event)"
        @secondary="handleSecondaryClick('SecondarySmFileUpload490', $event)"
      >
        Компонент 490
      </ce-secondary-sm-file-upload490>
      <ce-secondary-sm-rating491
        key="490"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmRating491', $event)"
        @secondary="handleSecondaryClick('SecondarySmRating491', $event)"
      >
        Компонент 491
      </ce-secondary-sm-rating491>
      <ce-secondary-sm-search492
        key="491"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmSearch492', $event)"
        @secondary="handleSecondaryClick('SecondarySmSearch492', $event)"
      >
        Компонент 492
      </ce-secondary-sm-search492>
      <ce-secondary-sm-filter493
        key="492"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmFilter493', $event)"
        @secondary="handleSecondaryClick('SecondarySmFilter493', $event)"
      >
        Компонент 493
      </ce-secondary-sm-filter493>
      <ce-secondary-sm-stepper494
        key="493"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmStepper494', $event)"
        @secondary="handleSecondaryClick('SecondarySmStepper494', $event)"
      >
        Компонент 494
      </ce-secondary-sm-stepper494>
      <ce-secondary-sm-timeline495
        key="494"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmTimeline495', $event)"
        @secondary="handleSecondaryClick('SecondarySmTimeline495', $event)"
      >
        Компонент 495
      </ce-secondary-sm-timeline495>
      <ce-secondary-sm-chart496
        key="495"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmChart496', $event)"
        @secondary="handleSecondaryClick('SecondarySmChart496', $event)"
      >
        Компонент 496
      </ce-secondary-sm-chart496>
      <ce-secondary-sm-grid497
        key="496"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmGrid497', $event)"
        @secondary="handleSecondaryClick('SecondarySmGrid497', $event)"
      >
        Компонент 497
      </ce-secondary-sm-grid497>
      <ce-secondary-sm-layout498
        key="497"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SecondarySmLayout498', $event)"
        @secondary="handleSecondaryClick('SecondarySmLayout498', $event)"
      >
        Компонент 498
      </ce-secondary-sm-layout498>
      <ce-secondary-sm-container499
        key="498"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SecondarySmContainer499', $event)"
        @secondary="handleSecondaryClick('SecondarySmContainer499', $event)"
      >
        Компонент 499
      </ce-secondary-sm-container499>
      <ce-success-sm-button500
        key="499"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmButton500', $event)"
        @secondary="handleSecondaryClick('SuccessSmButton500', $event)"
      >
        Компонент 500
      </ce-success-sm-button500>
      <ce-success-sm-input501
        key="500"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmInput501', $event)"
        @secondary="handleSecondaryClick('SuccessSmInput501', $event)"
      >
        Компонент 501
      </ce-success-sm-input501>
      <ce-success-sm-card502
        key="501"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmCard502', $event)"
        @secondary="handleSecondaryClick('SuccessSmCard502', $event)"
      >
        Компонент 502
      </ce-success-sm-card502>
      <ce-success-sm-modal503
        key="502"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmModal503', $event)"
        @secondary="handleSecondaryClick('SuccessSmModal503', $event)"
      >
        Компонент 503
      </ce-success-sm-modal503>
      <ce-success-sm-icon504
        key="503"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmIcon504', $event)"
        @secondary="handleSecondaryClick('SuccessSmIcon504', $event)"
      >
        Компонент 504
      </ce-success-sm-icon504>
      <ce-success-sm-badge505
        key="504"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmBadge505', $event)"
        @secondary="handleSecondaryClick('SuccessSmBadge505', $event)"
      >
        Компонент 505
      </ce-success-sm-badge505>
      <ce-success-sm-alert506
        key="505"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmAlert506', $event)"
        @secondary="handleSecondaryClick('SuccessSmAlert506', $event)"
      >
        Компонент 506
      </ce-success-sm-alert506>
      <ce-success-sm-avatar507
        key="506"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmAvatar507', $event)"
        @secondary="handleSecondaryClick('SuccessSmAvatar507', $event)"
      >
        Компонент 507
      </ce-success-sm-avatar507>
      <ce-success-sm-checkbox508
        key="507"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmCheckbox508', $event)"
        @secondary="handleSecondaryClick('SuccessSmCheckbox508', $event)"
      >
        Компонент 508
      </ce-success-sm-checkbox508>
      <ce-success-sm-radio509
        key="508"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmRadio509', $event)"
        @secondary="handleSecondaryClick('SuccessSmRadio509', $event)"
      >
        Компонент 509
      </ce-success-sm-radio509>
      <ce-success-sm-switch510
        key="509"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmSwitch510', $event)"
        @secondary="handleSecondaryClick('SuccessSmSwitch510', $event)"
      >
        Компонент 510
      </ce-success-sm-switch510>
      <ce-success-sm-slider511
        key="510"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmSlider511', $event)"
        @secondary="handleSecondaryClick('SuccessSmSlider511', $event)"
      >
        Компонент 511
      </ce-success-sm-slider511>
      <ce-success-sm-progress512
        key="511"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmProgress512', $event)"
        @secondary="handleSecondaryClick('SuccessSmProgress512', $event)"
      >
        Компонент 512
      </ce-success-sm-progress512>
      <ce-success-sm-tooltip513
        key="512"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmTooltip513', $event)"
        @secondary="handleSecondaryClick('SuccessSmTooltip513', $event)"
      >
        Компонент 513
      </ce-success-sm-tooltip513>
      <ce-success-sm-dropdown514
        key="513"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmDropdown514', $event)"
        @secondary="handleSecondaryClick('SuccessSmDropdown514', $event)"
      >
        Компонент 514
      </ce-success-sm-dropdown514>
      <ce-success-sm-list515
        key="514"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmList515', $event)"
        @secondary="handleSecondaryClick('SuccessSmList515', $event)"
      >
        Компонент 515
      </ce-success-sm-list515>
      <ce-success-sm-table516
        key="515"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmTable516', $event)"
        @secondary="handleSecondaryClick('SuccessSmTable516', $event)"
      >
        Компонент 516
      </ce-success-sm-table516>
      <ce-success-sm-tab517
        key="516"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmTab517', $event)"
        @secondary="handleSecondaryClick('SuccessSmTab517', $event)"
      >
        Компонент 517
      </ce-success-sm-tab517>
      <ce-success-sm-accordion518
        key="517"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmAccordion518', $event)"
        @secondary="handleSecondaryClick('SuccessSmAccordion518', $event)"
      >
        Компонент 518
      </ce-success-sm-accordion518>
      <ce-success-sm-carousel519
        key="518"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmCarousel519', $event)"
        @secondary="handleSecondaryClick('SuccessSmCarousel519', $event)"
      >
        Компонент 519
      </ce-success-sm-carousel519>
      <ce-success-sm-form520
        key="519"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmForm520', $event)"
        @secondary="handleSecondaryClick('SuccessSmForm520', $event)"
      >
        Компонент 520
      </ce-success-sm-form520>
      <ce-success-sm-select521
        key="520"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmSelect521', $event)"
        @secondary="handleSecondaryClick('SuccessSmSelect521', $event)"
      >
        Компонент 521
      </ce-success-sm-select521>
      <ce-success-sm-textarea522
        key="521"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmTextarea522', $event)"
        @secondary="handleSecondaryClick('SuccessSmTextarea522', $event)"
      >
        Компонент 522
      </ce-success-sm-textarea522>
      <ce-success-sm-spinner523
        key="522"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmSpinner523', $event)"
        @secondary="handleSecondaryClick('SuccessSmSpinner523', $event)"
      >
        Компонент 523
      </ce-success-sm-spinner523>
      <ce-success-sm-breadcrumb524
        key="523"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmBreadcrumb524', $event)"
        @secondary="handleSecondaryClick('SuccessSmBreadcrumb524', $event)"
      >
        Компонент 524
      </ce-success-sm-breadcrumb524>
      <ce-success-sm-pagination525
        key="524"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmPagination525', $event)"
        @secondary="handleSecondaryClick('SuccessSmPagination525', $event)"
      >
        Компонент 525
      </ce-success-sm-pagination525>
      <ce-success-sm-navbar526
        key="525"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmNavbar526', $event)"
        @secondary="handleSecondaryClick('SuccessSmNavbar526', $event)"
      >
        Компонент 526
      </ce-success-sm-navbar526>
      <ce-success-sm-sidebar527
        key="526"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmSidebar527', $event)"
        @secondary="handleSecondaryClick('SuccessSmSidebar527', $event)"
      >
        Компонент 527
      </ce-success-sm-sidebar527>
      <ce-success-sm-footer528
        key="527"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmFooter528', $event)"
        @secondary="handleSecondaryClick('SuccessSmFooter528', $event)"
      >
        Компонент 528
      </ce-success-sm-footer528>
      <ce-success-sm-header529
        key="528"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmHeader529', $event)"
        @secondary="handleSecondaryClick('SuccessSmHeader529', $event)"
      >
        Компонент 529
      </ce-success-sm-header529>
      <ce-success-sm-menu530
        key="529"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmMenu530', $event)"
        @secondary="handleSecondaryClick('SuccessSmMenu530', $event)"
      >
        Компонент 530
      </ce-success-sm-menu530>
      <ce-success-sm-panel531
        key="530"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmPanel531', $event)"
        @secondary="handleSecondaryClick('SuccessSmPanel531', $event)"
      >
        Компонент 531
      </ce-success-sm-panel531>
      <ce-success-sm-dialog532
        key="531"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmDialog532', $event)"
        @secondary="handleSecondaryClick('SuccessSmDialog532', $event)"
      >
        Компонент 532
      </ce-success-sm-dialog532>
      <ce-success-sm-toast533
        key="532"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmToast533', $event)"
        @secondary="handleSecondaryClick('SuccessSmToast533', $event)"
      >
        Компонент 533
      </ce-success-sm-toast533>
      <ce-success-sm-notification534
        key="533"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmNotification534', $event)"
        @secondary="handleSecondaryClick('SuccessSmNotification534', $event)"
      >
        Компонент 534
      </ce-success-sm-notification534>
      <ce-success-sm-popover535
        key="534"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmPopover535', $event)"
        @secondary="handleSecondaryClick('SuccessSmPopover535', $event)"
      >
        Компонент 535
      </ce-success-sm-popover535>
      <ce-success-sm-calendar536
        key="535"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmCalendar536', $event)"
        @secondary="handleSecondaryClick('SuccessSmCalendar536', $event)"
      >
        Компонент 536
      </ce-success-sm-calendar536>
      <ce-success-sm-date-picker537
        key="536"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmDatePicker537', $event)"
        @secondary="handleSecondaryClick('SuccessSmDatePicker537', $event)"
      >
        Компонент 537
      </ce-success-sm-date-picker537>
      <ce-success-sm-time-picker538
        key="537"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmTimePicker538', $event)"
        @secondary="handleSecondaryClick('SuccessSmTimePicker538', $event)"
      >
        Компонент 538
      </ce-success-sm-time-picker538>
      <ce-success-sm-color-picker539
        key="538"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmColorPicker539', $event)"
        @secondary="handleSecondaryClick('SuccessSmColorPicker539', $event)"
      >
        Компонент 539
      </ce-success-sm-color-picker539>
      <ce-success-sm-file-upload540
        key="539"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmFileUpload540', $event)"
        @secondary="handleSecondaryClick('SuccessSmFileUpload540', $event)"
      >
        Компонент 540
      </ce-success-sm-file-upload540>
      <ce-success-sm-rating541
        key="540"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmRating541', $event)"
        @secondary="handleSecondaryClick('SuccessSmRating541', $event)"
      >
        Компонент 541
      </ce-success-sm-rating541>
      <ce-success-sm-search542
        key="541"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmSearch542', $event)"
        @secondary="handleSecondaryClick('SuccessSmSearch542', $event)"
      >
        Компонент 542
      </ce-success-sm-search542>
      <ce-success-sm-filter543
        key="542"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmFilter543', $event)"
        @secondary="handleSecondaryClick('SuccessSmFilter543', $event)"
      >
        Компонент 543
      </ce-success-sm-filter543>
      <ce-success-sm-stepper544
        key="543"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmStepper544', $event)"
        @secondary="handleSecondaryClick('SuccessSmStepper544', $event)"
      >
        Компонент 544
      </ce-success-sm-stepper544>
      <ce-success-sm-timeline545
        key="544"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmTimeline545', $event)"
        @secondary="handleSecondaryClick('SuccessSmTimeline545', $event)"
      >
        Компонент 545
      </ce-success-sm-timeline545>
      <ce-success-sm-chart546
        key="545"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmChart546', $event)"
        @secondary="handleSecondaryClick('SuccessSmChart546', $event)"
      >
        Компонент 546
      </ce-success-sm-chart546>
      <ce-success-sm-grid547
        key="546"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmGrid547', $event)"
        @secondary="handleSecondaryClick('SuccessSmGrid547', $event)"
      >
        Компонент 547
      </ce-success-sm-grid547>
      <ce-success-sm-layout548
        key="547"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('SuccessSmLayout548', $event)"
        @secondary="handleSecondaryClick('SuccessSmLayout548', $event)"
      >
        Компонент 548
      </ce-success-sm-layout548>
      <ce-success-sm-container549
        key="548"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('SuccessSmContainer549', $event)"
        @secondary="handleSecondaryClick('SuccessSmContainer549', $event)"
      >
        Компонент 549
      </ce-success-sm-container549>
      <ce-warning-sm-button550
        key="549"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('WarningSmButton550', $event)"
        @secondary="handleSecondaryClick('WarningSmButton550', $event)"
      >
        Компонент 550
      </ce-warning-sm-button550>
      <ce-warning-sm-input551
        key="550"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('WarningSmInput551', $event)"
        @secondary="handleSecondaryClick('WarningSmInput551', $event)"
      >
        Компонент 551
      </ce-warning-sm-input551>
      <ce-warning-sm-card552
        key="551"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('WarningSmCard552', $event)"
        @secondary="handleSecondaryClick('WarningSmCard552', $event)"
      >
        Компонент 552
      </ce-warning-sm-card552>
      <ce-warning-sm-modal553
        key="552"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('WarningSmModal553', $event)"
        @secondary="handleSecondaryClick('WarningSmModal553', $event)"
      >
        Компонент 553
      </ce-warning-sm-modal553>
      <ce-warning-sm-icon554
        key="553"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('WarningSmIcon554', $event)"
        @secondary="handleSecondaryClick('WarningSmIcon554', $event)"
      >
        Компонент 554
      </ce-warning-sm-icon554>
      <ce-warning-sm-badge555
        key="554"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('WarningSmBadge555', $event)"
        @secondary="handleSecondaryClick('WarningSmBadge555', $event)"
      >
        Компонент 555
      </ce-warning-sm-badge555>
      <ce-warning-sm-alert556
        key="555"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('WarningSmAlert556', $event)"
        @secondary="handleSecondaryClick('WarningSmAlert556', $event)"
      >
        Компонент 556
      </ce-warning-sm-alert556>
      <ce-warning-sm-avatar557
        key="556"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('WarningSmAvatar557', $event)"
        @secondary="handleSecondaryClick('WarningSmAvatar557', $event)"
      >
        Компонент 557
      </ce-warning-sm-avatar557>
      <ce-warning-sm-checkbox558
        key="557"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('WarningSmCheckbox558', $event)"
        @secondary="handleSecondaryClick('WarningSmCheckbox558', $event)"
      >
        Компонент 558
      </ce-warning-sm-checkbox558>
      <ce-warning-sm-radio559
        key="558"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('WarningSmRadio559', $event)"
        @secondary="handleSecondaryClick('WarningSmRadio559', $event)"
      >
        Компонент 559
      </ce-warning-sm-radio559>
      <ce-warning-sm-switch560
        key="559"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('WarningSmSwitch560', $event)"
        @secondary="handleSecondaryClick('WarningSmSwitch560', $event)"
      >
        Компонент 560
      </ce-warning-sm-switch560>
      <ce-warning-sm-slider561
        key="560"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('WarningSmSlider561', $event)"
        @secondary="handleSecondaryClick('WarningSmSlider561', $event)"
      >
        Компонент 561
      </ce-warning-sm-slider561>
      <ce-warning-sm-progress562
        key="561"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('WarningSmProgress562', $event)"
        @secondary="handleSecondaryClick('WarningSmProgress562', $event)"
      >
        Компонент 562
      </ce-warning-sm-progress562>
      <ce-warning-sm-tooltip563
        key="562"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('WarningSmTooltip563', $event)"
        @secondary="handleSecondaryClick('WarningSmTooltip563', $event)"
      >
        Компонент 563
      </ce-warning-sm-tooltip563>
      <ce-warning-sm-dropdown564
        key="563"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('WarningSmDropdown564', $event)"
        @secondary="handleSecondaryClick('WarningSmDropdown564', $event)"
      >
        Компонент 564
      </ce-warning-sm-dropdown564>
      <ce-warning-sm-list565
        key="564"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('WarningSmList565', $event)"
        @secondary="handleSecondaryClick('WarningSmList565', $event)"
      >
        Компонент 565
      </ce-warning-sm-list565>
      <ce-warning-sm-table566
        key="565"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('WarningSmTable566', $event)"
        @secondary="handleSecondaryClick('WarningSmTable566', $event)"
      >
        Компонент 566
      </ce-warning-sm-table566>
      <ce-warning-sm-tab567
        key="566"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('WarningSmTab567', $event)"
        @secondary="handleSecondaryClick('WarningSmTab567', $event)"
      >
        Компонент 567
      </ce-warning-sm-tab567>
      <ce-warning-sm-accordion568
        key="567"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('WarningSmAccordion568', $event)"
        @secondary="handleSecondaryClick('WarningSmAccordion568', $event)"
      >
        Компонент 568
      </ce-warning-sm-accordion568>
      <ce-warning-sm-carousel569
        key="568"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('WarningSmCarousel569', $event)"
        @secondary="handleSecondaryClick('WarningSmCarousel569', $event)"
      >
        Компонент 569
      </ce-warning-sm-carousel569>
      <ce-warning-sm-form570
        key="569"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('WarningSmForm570', $event)"
        @secondary="handleSecondaryClick('WarningSmForm570', $event)"
      >
        Компонент 570
      </ce-warning-sm-form570>
      <ce-warning-sm-select571
        key="570"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('WarningSmSelect571', $event)"
        @secondary="handleSecondaryClick('WarningSmSelect571', $event)"
      >
        Компонент 571
      </ce-warning-sm-select571>
      <ce-warning-sm-textarea572
        key="571"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('WarningSmTextarea572', $event)"
        @secondary="handleSecondaryClick('WarningSmTextarea572', $event)"
      >
        Компонент 572
      </ce-warning-sm-textarea572>
      <ce-warning-sm-spinner573
        key="572"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('WarningSmSpinner573', $event)"
        @secondary="handleSecondaryClick('WarningSmSpinner573', $event)"
      >
        Компонент 573
      </ce-warning-sm-spinner573>
      <ce-warning-sm-breadcrumb574
        key="573"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('WarningSmBreadcrumb574', $event)"
        @secondary="handleSecondaryClick('WarningSmBreadcrumb574', $event)"
      >
        Компонент 574
      </ce-warning-sm-breadcrumb574>
      <ce-warning-sm-pagination575
        key="574"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('WarningSmPagination575', $event)"
        @secondary="handleSecondaryClick('WarningSmPagination575', $event)"
      >
        Компонент 575
      </ce-warning-sm-pagination575>
      <ce-warning-sm-navbar576
        key="575"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('WarningSmNavbar576', $event)"
        @secondary="handleSecondaryClick('WarningSmNavbar576', $event)"
      >
        Компонент 576
      </ce-warning-sm-navbar576>
      <ce-warning-sm-sidebar577
        key="576"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('WarningSmSidebar577', $event)"
        @secondary="handleSecondaryClick('WarningSmSidebar577', $event)"
      >
        Компонент 577
      </ce-warning-sm-sidebar577>
      <ce-warning-sm-footer578
        key="577"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('WarningSmFooter578', $event)"
        @secondary="handleSecondaryClick('WarningSmFooter578', $event)"
      >
        Компонент 578
      </ce-warning-sm-footer578>
      <ce-warning-sm-header579
        key="578"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('WarningSmHeader579', $event)"
        @secondary="handleSecondaryClick('WarningSmHeader579', $event)"
      >
        Компонент 579
      </ce-warning-sm-header579>
      <ce-warning-sm-menu580
        key="579"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('WarningSmMenu580', $event)"
        @secondary="handleSecondaryClick('WarningSmMenu580', $event)"
      >
        Компонент 580
      </ce-warning-sm-menu580>
      <ce-warning-sm-panel581
        key="580"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('WarningSmPanel581', $event)"
        @secondary="handleSecondaryClick('WarningSmPanel581', $event)"
      >
        Компонент 581
      </ce-warning-sm-panel581>
      <ce-warning-sm-dialog582
        key="581"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('WarningSmDialog582', $event)"
        @secondary="handleSecondaryClick('WarningSmDialog582', $event)"
      >
        Компонент 582
      </ce-warning-sm-dialog582>
      <ce-warning-sm-toast583
        key="582"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('WarningSmToast583', $event)"
        @secondary="handleSecondaryClick('WarningSmToast583', $event)"
      >
        Компонент 583
      </ce-warning-sm-toast583>
      <ce-warning-sm-notification584
        key="583"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('WarningSmNotification584', $event)"
        @secondary="handleSecondaryClick('WarningSmNotification584', $event)"
      >
        Компонент 584
      </ce-warning-sm-notification584>
      <ce-warning-sm-popover585
        key="584"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('WarningSmPopover585', $event)"
        @secondary="handleSecondaryClick('WarningSmPopover585', $event)"
      >
        Компонент 585
      </ce-warning-sm-popover585>
      <ce-warning-sm-calendar586
        key="585"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('WarningSmCalendar586', $event)"
        @secondary="handleSecondaryClick('WarningSmCalendar586', $event)"
      >
        Компонент 586
      </ce-warning-sm-calendar586>
      <ce-warning-sm-date-picker587
        key="586"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('WarningSmDatePicker587', $event)"
        @secondary="handleSecondaryClick('WarningSmDatePicker587', $event)"
      >
        Компонент 587
      </ce-warning-sm-date-picker587>
      <ce-warning-sm-time-picker588
        key="587"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('WarningSmTimePicker588', $event)"
        @secondary="handleSecondaryClick('WarningSmTimePicker588', $event)"
      >
        Компонент 588
      </ce-warning-sm-time-picker588>
      <ce-warning-sm-color-picker589
        key="588"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('WarningSmColorPicker589', $event)"
        @secondary="handleSecondaryClick('WarningSmColorPicker589', $event)"
      >
        Компонент 589
      </ce-warning-sm-color-picker589>
      <ce-warning-sm-file-upload590
        key="589"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('WarningSmFileUpload590', $event)"
        @secondary="handleSecondaryClick('WarningSmFileUpload590', $event)"
      >
        Компонент 590
      </ce-warning-sm-file-upload590>
      <ce-warning-sm-rating591
        key="590"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('WarningSmRating591', $event)"
        @secondary="handleSecondaryClick('WarningSmRating591', $event)"
      >
        Компонент 591
      </ce-warning-sm-rating591>
      <ce-warning-sm-search592
        key="591"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('WarningSmSearch592', $event)"
        @secondary="handleSecondaryClick('WarningSmSearch592', $event)"
      >
        Компонент 592
      </ce-warning-sm-search592>
      <ce-warning-sm-filter593
        key="592"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('WarningSmFilter593', $event)"
        @secondary="handleSecondaryClick('WarningSmFilter593', $event)"
      >
        Компонент 593
      </ce-warning-sm-filter593>
      <ce-warning-sm-stepper594
        key="593"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('WarningSmStepper594', $event)"
        @secondary="handleSecondaryClick('WarningSmStepper594', $event)"
      >
        Компонент 594
      </ce-warning-sm-stepper594>
      <ce-warning-sm-timeline595
        key="594"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('WarningSmTimeline595', $event)"
        @secondary="handleSecondaryClick('WarningSmTimeline595', $event)"
      >
        Компонент 595
      </ce-warning-sm-timeline595>
      <ce-warning-sm-chart596
        key="595"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('WarningSmChart596', $event)"
        @secondary="handleSecondaryClick('WarningSmChart596', $event)"
      >
        Компонент 596
      </ce-warning-sm-chart596>
      <ce-warning-sm-grid597
        key="596"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('WarningSmGrid597', $event)"
        @secondary="handleSecondaryClick('WarningSmGrid597', $event)"
      >
        Компонент 597
      </ce-warning-sm-grid597>
      <ce-warning-sm-layout598
        key="597"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('WarningSmLayout598', $event)"
        @secondary="handleSecondaryClick('WarningSmLayout598', $event)"
      >
        Компонент 598
      </ce-warning-sm-layout598>
      <ce-warning-sm-container599
        key="598"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('WarningSmContainer599', $event)"
        @secondary="handleSecondaryClick('WarningSmContainer599', $event)"
      >
        Компонент 599
      </ce-warning-sm-container599>
      <ce-danger-sm-button600
        key="599"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DangerSmButton600', $event)"
        @secondary="handleSecondaryClick('DangerSmButton600', $event)"
      >
        Компонент 600
      </ce-danger-sm-button600>
      <ce-danger-sm-input601
        key="600"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DangerSmInput601', $event)"
        @secondary="handleSecondaryClick('DangerSmInput601', $event)"
      >
        Компонент 601
      </ce-danger-sm-input601>
      <ce-danger-sm-card602
        key="601"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DangerSmCard602', $event)"
        @secondary="handleSecondaryClick('DangerSmCard602', $event)"
      >
        Компонент 602
      </ce-danger-sm-card602>
      <ce-danger-sm-modal603
        key="602"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DangerSmModal603', $event)"
        @secondary="handleSecondaryClick('DangerSmModal603', $event)"
      >
        Компонент 603
      </ce-danger-sm-modal603>
      <ce-danger-sm-icon604
        key="603"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DangerSmIcon604', $event)"
        @secondary="handleSecondaryClick('DangerSmIcon604', $event)"
      >
        Компонент 604
      </ce-danger-sm-icon604>
      <ce-danger-sm-badge605
        key="604"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DangerSmBadge605', $event)"
        @secondary="handleSecondaryClick('DangerSmBadge605', $event)"
      >
        Компонент 605
      </ce-danger-sm-badge605>
      <ce-danger-sm-alert606
        key="605"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DangerSmAlert606', $event)"
        @secondary="handleSecondaryClick('DangerSmAlert606', $event)"
      >
        Компонент 606
      </ce-danger-sm-alert606>
      <ce-danger-sm-avatar607
        key="606"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DangerSmAvatar607', $event)"
        @secondary="handleSecondaryClick('DangerSmAvatar607', $event)"
      >
        Компонент 607
      </ce-danger-sm-avatar607>
      <ce-danger-sm-checkbox608
        key="607"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DangerSmCheckbox608', $event)"
        @secondary="handleSecondaryClick('DangerSmCheckbox608', $event)"
      >
        Компонент 608
      </ce-danger-sm-checkbox608>
      <ce-danger-sm-radio609
        key="608"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DangerSmRadio609', $event)"
        @secondary="handleSecondaryClick('DangerSmRadio609', $event)"
      >
        Компонент 609
      </ce-danger-sm-radio609>
      <ce-danger-sm-switch610
        key="609"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DangerSmSwitch610', $event)"
        @secondary="handleSecondaryClick('DangerSmSwitch610', $event)"
      >
        Компонент 610
      </ce-danger-sm-switch610>
      <ce-danger-sm-slider611
        key="610"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DangerSmSlider611', $event)"
        @secondary="handleSecondaryClick('DangerSmSlider611', $event)"
      >
        Компонент 611
      </ce-danger-sm-slider611>
      <ce-danger-sm-progress612
        key="611"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DangerSmProgress612', $event)"
        @secondary="handleSecondaryClick('DangerSmProgress612', $event)"
      >
        Компонент 612
      </ce-danger-sm-progress612>
      <ce-danger-sm-tooltip613
        key="612"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DangerSmTooltip613', $event)"
        @secondary="handleSecondaryClick('DangerSmTooltip613', $event)"
      >
        Компонент 613
      </ce-danger-sm-tooltip613>
      <ce-danger-sm-dropdown614
        key="613"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DangerSmDropdown614', $event)"
        @secondary="handleSecondaryClick('DangerSmDropdown614', $event)"
      >
        Компонент 614
      </ce-danger-sm-dropdown614>
      <ce-danger-sm-list615
        key="614"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DangerSmList615', $event)"
        @secondary="handleSecondaryClick('DangerSmList615', $event)"
      >
        Компонент 615
      </ce-danger-sm-list615>
      <ce-danger-sm-table616
        key="615"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DangerSmTable616', $event)"
        @secondary="handleSecondaryClick('DangerSmTable616', $event)"
      >
        Компонент 616
      </ce-danger-sm-table616>
      <ce-danger-sm-tab617
        key="616"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DangerSmTab617', $event)"
        @secondary="handleSecondaryClick('DangerSmTab617', $event)"
      >
        Компонент 617
      </ce-danger-sm-tab617>
      <ce-danger-sm-accordion618
        key="617"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DangerSmAccordion618', $event)"
        @secondary="handleSecondaryClick('DangerSmAccordion618', $event)"
      >
        Компонент 618
      </ce-danger-sm-accordion618>
      <ce-danger-sm-carousel619
        key="618"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DangerSmCarousel619', $event)"
        @secondary="handleSecondaryClick('DangerSmCarousel619', $event)"
      >
        Компонент 619
      </ce-danger-sm-carousel619>
      <ce-danger-sm-form620
        key="619"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DangerSmForm620', $event)"
        @secondary="handleSecondaryClick('DangerSmForm620', $event)"
      >
        Компонент 620
      </ce-danger-sm-form620>
      <ce-danger-sm-select621
        key="620"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DangerSmSelect621', $event)"
        @secondary="handleSecondaryClick('DangerSmSelect621', $event)"
      >
        Компонент 621
      </ce-danger-sm-select621>
      <ce-danger-sm-textarea622
        key="621"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DangerSmTextarea622', $event)"
        @secondary="handleSecondaryClick('DangerSmTextarea622', $event)"
      >
        Компонент 622
      </ce-danger-sm-textarea622>
      <ce-danger-sm-spinner623
        key="622"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DangerSmSpinner623', $event)"
        @secondary="handleSecondaryClick('DangerSmSpinner623', $event)"
      >
        Компонент 623
      </ce-danger-sm-spinner623>
      <ce-danger-sm-breadcrumb624
        key="623"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DangerSmBreadcrumb624', $event)"
        @secondary="handleSecondaryClick('DangerSmBreadcrumb624', $event)"
      >
        Компонент 624
      </ce-danger-sm-breadcrumb624>
      <ce-danger-sm-pagination625
        key="624"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DangerSmPagination625', $event)"
        @secondary="handleSecondaryClick('DangerSmPagination625', $event)"
      >
        Компонент 625
      </ce-danger-sm-pagination625>
      <ce-danger-sm-navbar626
        key="625"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DangerSmNavbar626', $event)"
        @secondary="handleSecondaryClick('DangerSmNavbar626', $event)"
      >
        Компонент 626
      </ce-danger-sm-navbar626>
      <ce-danger-sm-sidebar627
        key="626"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DangerSmSidebar627', $event)"
        @secondary="handleSecondaryClick('DangerSmSidebar627', $event)"
      >
        Компонент 627
      </ce-danger-sm-sidebar627>
      <ce-danger-sm-footer628
        key="627"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DangerSmFooter628', $event)"
        @secondary="handleSecondaryClick('DangerSmFooter628', $event)"
      >
        Компонент 628
      </ce-danger-sm-footer628>
      <ce-danger-sm-header629
        key="628"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DangerSmHeader629', $event)"
        @secondary="handleSecondaryClick('DangerSmHeader629', $event)"
      >
        Компонент 629
      </ce-danger-sm-header629>
      <ce-danger-sm-menu630
        key="629"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DangerSmMenu630', $event)"
        @secondary="handleSecondaryClick('DangerSmMenu630', $event)"
      >
        Компонент 630
      </ce-danger-sm-menu630>
      <ce-danger-sm-panel631
        key="630"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DangerSmPanel631', $event)"
        @secondary="handleSecondaryClick('DangerSmPanel631', $event)"
      >
        Компонент 631
      </ce-danger-sm-panel631>
      <ce-danger-sm-dialog632
        key="631"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DangerSmDialog632', $event)"
        @secondary="handleSecondaryClick('DangerSmDialog632', $event)"
      >
        Компонент 632
      </ce-danger-sm-dialog632>
      <ce-danger-sm-toast633
        key="632"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DangerSmToast633', $event)"
        @secondary="handleSecondaryClick('DangerSmToast633', $event)"
      >
        Компонент 633
      </ce-danger-sm-toast633>
      <ce-danger-sm-notification634
        key="633"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DangerSmNotification634', $event)"
        @secondary="handleSecondaryClick('DangerSmNotification634', $event)"
      >
        Компонент 634
      </ce-danger-sm-notification634>
      <ce-danger-sm-popover635
        key="634"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DangerSmPopover635', $event)"
        @secondary="handleSecondaryClick('DangerSmPopover635', $event)"
      >
        Компонент 635
      </ce-danger-sm-popover635>
      <ce-danger-sm-calendar636
        key="635"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DangerSmCalendar636', $event)"
        @secondary="handleSecondaryClick('DangerSmCalendar636', $event)"
      >
        Компонент 636
      </ce-danger-sm-calendar636>
      <ce-danger-sm-date-picker637
        key="636"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DangerSmDatePicker637', $event)"
        @secondary="handleSecondaryClick('DangerSmDatePicker637', $event)"
      >
        Компонент 637
      </ce-danger-sm-date-picker637>
      <ce-danger-sm-time-picker638
        key="637"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DangerSmTimePicker638', $event)"
        @secondary="handleSecondaryClick('DangerSmTimePicker638', $event)"
      >
        Компонент 638
      </ce-danger-sm-time-picker638>
      <ce-danger-sm-color-picker639
        key="638"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DangerSmColorPicker639', $event)"
        @secondary="handleSecondaryClick('DangerSmColorPicker639', $event)"
      >
        Компонент 639
      </ce-danger-sm-color-picker639>
      <ce-danger-sm-file-upload640
        key="639"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DangerSmFileUpload640', $event)"
        @secondary="handleSecondaryClick('DangerSmFileUpload640', $event)"
      >
        Компонент 640
      </ce-danger-sm-file-upload640>
      <ce-danger-sm-rating641
        key="640"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('DangerSmRating641', $event)"
        @secondary="handleSecondaryClick('DangerSmRating641', $event)"
      >
        Компонент 641
      </ce-danger-sm-rating641>
      <ce-danger-sm-search642
        key="641"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('DangerSmSearch642', $event)"
        @secondary="handleSecondaryClick('DangerSmSearch642', $event)"
      >
        Компонент 642
      </ce-danger-sm-search642>
      <ce-danger-sm-filter643
        key="642"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('DangerSmFilter643', $event)"
        @secondary="handleSecondaryClick('DangerSmFilter643', $event)"
      >
        Компонент 643
      </ce-danger-sm-filter643>
      <ce-danger-sm-stepper644
        key="643"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('DangerSmStepper644', $event)"
        @secondary="handleSecondaryClick('DangerSmStepper644', $event)"
      >
        Компонент 644
      </ce-danger-sm-stepper644>
      <ce-danger-sm-timeline645
        key="644"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('DangerSmTimeline645', $event)"
        @secondary="handleSecondaryClick('DangerSmTimeline645', $event)"
      >
        Компонент 645
      </ce-danger-sm-timeline645>
      <ce-danger-sm-chart646
        key="645"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('DangerSmChart646', $event)"
        @secondary="handleSecondaryClick('DangerSmChart646', $event)"
      >
        Компонент 646
      </ce-danger-sm-chart646>
      <ce-danger-sm-grid647
        key="646"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('DangerSmGrid647', $event)"
        @secondary="handleSecondaryClick('DangerSmGrid647', $event)"
      >
        Компонент 647
      </ce-danger-sm-grid647>
      <ce-danger-sm-layout648
        key="647"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('DangerSmLayout648', $event)"
        @secondary="handleSecondaryClick('DangerSmLayout648', $event)"
      >
        Компонент 648
      </ce-danger-sm-layout648>
      <ce-danger-sm-container649
        key="648"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('DangerSmContainer649', $event)"
        @secondary="handleSecondaryClick('DangerSmContainer649', $event)"
      >
        Компонент 649
      </ce-danger-sm-container649>
      <ce-info-sm-button650
        key="649"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('InfoSmButton650', $event)"
        @secondary="handleSecondaryClick('InfoSmButton650', $event)"
      >
        Компонент 650
      </ce-info-sm-button650>
      <ce-info-sm-input651
        key="650"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('InfoSmInput651', $event)"
        @secondary="handleSecondaryClick('InfoSmInput651', $event)"
      >
        Компонент 651
      </ce-info-sm-input651>
      <ce-info-sm-card652
        key="651"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('InfoSmCard652', $event)"
        @secondary="handleSecondaryClick('InfoSmCard652', $event)"
      >
        Компонент 652
      </ce-info-sm-card652>
      <ce-info-sm-modal653
        key="652"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('InfoSmModal653', $event)"
        @secondary="handleSecondaryClick('InfoSmModal653', $event)"
      >
        Компонент 653
      </ce-info-sm-modal653>
      <ce-info-sm-icon654
        key="653"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('InfoSmIcon654', $event)"
        @secondary="handleSecondaryClick('InfoSmIcon654', $event)"
      >
        Компонент 654
      </ce-info-sm-icon654>
      <ce-info-sm-badge655
        key="654"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('InfoSmBadge655', $event)"
        @secondary="handleSecondaryClick('InfoSmBadge655', $event)"
      >
        Компонент 655
      </ce-info-sm-badge655>
      <ce-info-sm-alert656
        key="655"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('InfoSmAlert656', $event)"
        @secondary="handleSecondaryClick('InfoSmAlert656', $event)"
      >
        Компонент 656
      </ce-info-sm-alert656>
      <ce-info-sm-avatar657
        key="656"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('InfoSmAvatar657', $event)"
        @secondary="handleSecondaryClick('InfoSmAvatar657', $event)"
      >
        Компонент 657
      </ce-info-sm-avatar657>
      <ce-info-sm-checkbox658
        key="657"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('InfoSmCheckbox658', $event)"
        @secondary="handleSecondaryClick('InfoSmCheckbox658', $event)"
      >
        Компонент 658
      </ce-info-sm-checkbox658>
      <ce-info-sm-radio659
        key="658"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('InfoSmRadio659', $event)"
        @secondary="handleSecondaryClick('InfoSmRadio659', $event)"
      >
        Компонент 659
      </ce-info-sm-radio659>
      <ce-info-sm-switch660
        key="659"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('InfoSmSwitch660', $event)"
        @secondary="handleSecondaryClick('InfoSmSwitch660', $event)"
      >
        Компонент 660
      </ce-info-sm-switch660>
      <ce-info-sm-slider661
        key="660"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('InfoSmSlider661', $event)"
        @secondary="handleSecondaryClick('InfoSmSlider661', $event)"
      >
        Компонент 661
      </ce-info-sm-slider661>
      <ce-info-sm-progress662
        key="661"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('InfoSmProgress662', $event)"
        @secondary="handleSecondaryClick('InfoSmProgress662', $event)"
      >
        Компонент 662
      </ce-info-sm-progress662>
      <ce-info-sm-tooltip663
        key="662"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('InfoSmTooltip663', $event)"
        @secondary="handleSecondaryClick('InfoSmTooltip663', $event)"
      >
        Компонент 663
      </ce-info-sm-tooltip663>
      <ce-info-sm-dropdown664
        key="663"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('InfoSmDropdown664', $event)"
        @secondary="handleSecondaryClick('InfoSmDropdown664', $event)"
      >
        Компонент 664
      </ce-info-sm-dropdown664>
      <ce-info-sm-list665
        key="664"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('InfoSmList665', $event)"
        @secondary="handleSecondaryClick('InfoSmList665', $event)"
      >
        Компонент 665
      </ce-info-sm-list665>
      <ce-info-sm-table666
        key="665"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('InfoSmTable666', $event)"
        @secondary="handleSecondaryClick('InfoSmTable666', $event)"
      >
        Компонент 666
      </ce-info-sm-table666>
      <ce-info-sm-tab667
        key="666"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('InfoSmTab667', $event)"
        @secondary="handleSecondaryClick('InfoSmTab667', $event)"
      >
        Компонент 667
      </ce-info-sm-tab667>
      <ce-info-sm-accordion668
        key="667"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('InfoSmAccordion668', $event)"
        @secondary="handleSecondaryClick('InfoSmAccordion668', $event)"
      >
        Компонент 668
      </ce-info-sm-accordion668>
      <ce-info-sm-carousel669
        key="668"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('InfoSmCarousel669', $event)"
        @secondary="handleSecondaryClick('InfoSmCarousel669', $event)"
      >
        Компонент 669
      </ce-info-sm-carousel669>
      <ce-info-sm-form670
        key="669"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('InfoSmForm670', $event)"
        @secondary="handleSecondaryClick('InfoSmForm670', $event)"
      >
        Компонент 670
      </ce-info-sm-form670>
      <ce-info-sm-select671
        key="670"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('InfoSmSelect671', $event)"
        @secondary="handleSecondaryClick('InfoSmSelect671', $event)"
      >
        Компонент 671
      </ce-info-sm-select671>
      <ce-info-sm-textarea672
        key="671"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('InfoSmTextarea672', $event)"
        @secondary="handleSecondaryClick('InfoSmTextarea672', $event)"
      >
        Компонент 672
      </ce-info-sm-textarea672>
      <ce-info-sm-spinner673
        key="672"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('InfoSmSpinner673', $event)"
        @secondary="handleSecondaryClick('InfoSmSpinner673', $event)"
      >
        Компонент 673
      </ce-info-sm-spinner673>
      <ce-info-sm-breadcrumb674
        key="673"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('InfoSmBreadcrumb674', $event)"
        @secondary="handleSecondaryClick('InfoSmBreadcrumb674', $event)"
      >
        Компонент 674
      </ce-info-sm-breadcrumb674>
      <ce-info-sm-pagination675
        key="674"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('InfoSmPagination675', $event)"
        @secondary="handleSecondaryClick('InfoSmPagination675', $event)"
      >
        Компонент 675
      </ce-info-sm-pagination675>
      <ce-info-sm-navbar676
        key="675"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('InfoSmNavbar676', $event)"
        @secondary="handleSecondaryClick('InfoSmNavbar676', $event)"
      >
        Компонент 676
      </ce-info-sm-navbar676>
      <ce-info-sm-sidebar677
        key="676"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('InfoSmSidebar677', $event)"
        @secondary="handleSecondaryClick('InfoSmSidebar677', $event)"
      >
        Компонент 677
      </ce-info-sm-sidebar677>
      <ce-info-sm-footer678
        key="677"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('InfoSmFooter678', $event)"
        @secondary="handleSecondaryClick('InfoSmFooter678', $event)"
      >
        Компонент 678
      </ce-info-sm-footer678>
      <ce-info-sm-header679
        key="678"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('InfoSmHeader679', $event)"
        @secondary="handleSecondaryClick('InfoSmHeader679', $event)"
      >
        Компонент 679
      </ce-info-sm-header679>
      <ce-info-sm-menu680
        key="679"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('InfoSmMenu680', $event)"
        @secondary="handleSecondaryClick('InfoSmMenu680', $event)"
      >
        Компонент 680
      </ce-info-sm-menu680>
      <ce-info-sm-panel681
        key="680"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('InfoSmPanel681', $event)"
        @secondary="handleSecondaryClick('InfoSmPanel681', $event)"
      >
        Компонент 681
      </ce-info-sm-panel681>
      <ce-info-sm-dialog682
        key="681"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('InfoSmDialog682', $event)"
        @secondary="handleSecondaryClick('InfoSmDialog682', $event)"
      >
        Компонент 682
      </ce-info-sm-dialog682>
      <ce-info-sm-toast683
        key="682"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('InfoSmToast683', $event)"
        @secondary="handleSecondaryClick('InfoSmToast683', $event)"
      >
        Компонент 683
      </ce-info-sm-toast683>
      <ce-info-sm-notification684
        key="683"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('InfoSmNotification684', $event)"
        @secondary="handleSecondaryClick('InfoSmNotification684', $event)"
      >
        Компонент 684
      </ce-info-sm-notification684>
      <ce-info-sm-popover685
        key="684"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('InfoSmPopover685', $event)"
        @secondary="handleSecondaryClick('InfoSmPopover685', $event)"
      >
        Компонент 685
      </ce-info-sm-popover685>
      <ce-info-sm-calendar686
        key="685"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('InfoSmCalendar686', $event)"
        @secondary="handleSecondaryClick('InfoSmCalendar686', $event)"
      >
        Компонент 686
      </ce-info-sm-calendar686>
      <ce-info-sm-date-picker687
        key="686"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('InfoSmDatePicker687', $event)"
        @secondary="handleSecondaryClick('InfoSmDatePicker687', $event)"
      >
        Компонент 687
      </ce-info-sm-date-picker687>
      <ce-info-sm-time-picker688
        key="687"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('InfoSmTimePicker688', $event)"
        @secondary="handleSecondaryClick('InfoSmTimePicker688', $event)"
      >
        Компонент 688
      </ce-info-sm-time-picker688>
      <ce-info-sm-color-picker689
        key="688"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('InfoSmColorPicker689', $event)"
        @secondary="handleSecondaryClick('InfoSmColorPicker689', $event)"
      >
        Компонент 689
      </ce-info-sm-color-picker689>
      <ce-info-sm-file-upload690
        key="689"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('InfoSmFileUpload690', $event)"
        @secondary="handleSecondaryClick('InfoSmFileUpload690', $event)"
      >
        Компонент 690
      </ce-info-sm-file-upload690>
      <ce-info-sm-rating691
        key="690"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('InfoSmRating691', $event)"
        @secondary="handleSecondaryClick('InfoSmRating691', $event)"
      >
        Компонент 691
      </ce-info-sm-rating691>
      <ce-info-sm-search692
        key="691"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('InfoSmSearch692', $event)"
        @secondary="handleSecondaryClick('InfoSmSearch692', $event)"
      >
        Компонент 692
      </ce-info-sm-search692>
      <ce-info-sm-filter693
        key="692"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('InfoSmFilter693', $event)"
        @secondary="handleSecondaryClick('InfoSmFilter693', $event)"
      >
        Компонент 693
      </ce-info-sm-filter693>
      <ce-info-sm-stepper694
        key="693"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('InfoSmStepper694', $event)"
        @secondary="handleSecondaryClick('InfoSmStepper694', $event)"
      >
        Компонент 694
      </ce-info-sm-stepper694>
      <ce-info-sm-timeline695
        key="694"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('InfoSmTimeline695', $event)"
        @secondary="handleSecondaryClick('InfoSmTimeline695', $event)"
      >
        Компонент 695
      </ce-info-sm-timeline695>
      <ce-info-sm-chart696
        key="695"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('InfoSmChart696', $event)"
        @secondary="handleSecondaryClick('InfoSmChart696', $event)"
      >
        Компонент 696
      </ce-info-sm-chart696>
      <ce-info-sm-grid697
        key="696"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('InfoSmGrid697', $event)"
        @secondary="handleSecondaryClick('InfoSmGrid697', $event)"
      >
        Компонент 697
      </ce-info-sm-grid697>
      <ce-info-sm-layout698
        key="697"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('InfoSmLayout698', $event)"
        @secondary="handleSecondaryClick('InfoSmLayout698', $event)"
      >
        Компонент 698
      </ce-info-sm-layout698>
      <ce-info-sm-container699
        key="698"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('InfoSmContainer699', $event)"
        @secondary="handleSecondaryClick('InfoSmContainer699', $event)"
      >
        Компонент 699
      </ce-info-sm-container699>
      <ce-light-sm-button700
        key="699"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightSmButton700', $event)"
        @secondary="handleSecondaryClick('LightSmButton700', $event)"
      >
        Компонент 700
      </ce-light-sm-button700>
      <ce-light-sm-input701
        key="700"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightSmInput701', $event)"
        @secondary="handleSecondaryClick('LightSmInput701', $event)"
      >
        Компонент 701
      </ce-light-sm-input701>
      <ce-light-sm-card702
        key="701"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightSmCard702', $event)"
        @secondary="handleSecondaryClick('LightSmCard702', $event)"
      >
        Компонент 702
      </ce-light-sm-card702>
      <ce-light-sm-modal703
        key="702"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightSmModal703', $event)"
        @secondary="handleSecondaryClick('LightSmModal703', $event)"
      >
        Компонент 703
      </ce-light-sm-modal703>
      <ce-light-sm-icon704
        key="703"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightSmIcon704', $event)"
        @secondary="handleSecondaryClick('LightSmIcon704', $event)"
      >
        Компонент 704
      </ce-light-sm-icon704>
      <ce-light-sm-badge705
        key="704"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightSmBadge705', $event)"
        @secondary="handleSecondaryClick('LightSmBadge705', $event)"
      >
        Компонент 705
      </ce-light-sm-badge705>
      <ce-light-sm-alert706
        key="705"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightSmAlert706', $event)"
        @secondary="handleSecondaryClick('LightSmAlert706', $event)"
      >
        Компонент 706
      </ce-light-sm-alert706>
      <ce-light-sm-avatar707
        key="706"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightSmAvatar707', $event)"
        @secondary="handleSecondaryClick('LightSmAvatar707', $event)"
      >
        Компонент 707
      </ce-light-sm-avatar707>
      <ce-light-sm-checkbox708
        key="707"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightSmCheckbox708', $event)"
        @secondary="handleSecondaryClick('LightSmCheckbox708', $event)"
      >
        Компонент 708
      </ce-light-sm-checkbox708>
      <ce-light-sm-radio709
        key="708"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightSmRadio709', $event)"
        @secondary="handleSecondaryClick('LightSmRadio709', $event)"
      >
        Компонент 709
      </ce-light-sm-radio709>
      <ce-light-sm-switch710
        key="709"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightSmSwitch710', $event)"
        @secondary="handleSecondaryClick('LightSmSwitch710', $event)"
      >
        Компонент 710
      </ce-light-sm-switch710>
      <ce-light-sm-slider711
        key="710"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightSmSlider711', $event)"
        @secondary="handleSecondaryClick('LightSmSlider711', $event)"
      >
        Компонент 711
      </ce-light-sm-slider711>
      <ce-light-sm-progress712
        key="711"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightSmProgress712', $event)"
        @secondary="handleSecondaryClick('LightSmProgress712', $event)"
      >
        Компонент 712
      </ce-light-sm-progress712>
      <ce-light-sm-tooltip713
        key="712"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightSmTooltip713', $event)"
        @secondary="handleSecondaryClick('LightSmTooltip713', $event)"
      >
        Компонент 713
      </ce-light-sm-tooltip713>
      <ce-light-sm-dropdown714
        key="713"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightSmDropdown714', $event)"
        @secondary="handleSecondaryClick('LightSmDropdown714', $event)"
      >
        Компонент 714
      </ce-light-sm-dropdown714>
      <ce-light-sm-list715
        key="714"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightSmList715', $event)"
        @secondary="handleSecondaryClick('LightSmList715', $event)"
      >
        Компонент 715
      </ce-light-sm-list715>
      <ce-light-sm-table716
        key="715"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightSmTable716', $event)"
        @secondary="handleSecondaryClick('LightSmTable716', $event)"
      >
        Компонент 716
      </ce-light-sm-table716>
      <ce-light-sm-tab717
        key="716"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightSmTab717', $event)"
        @secondary="handleSecondaryClick('LightSmTab717', $event)"
      >
        Компонент 717
      </ce-light-sm-tab717>
      <ce-light-sm-accordion718
        key="717"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightSmAccordion718', $event)"
        @secondary="handleSecondaryClick('LightSmAccordion718', $event)"
      >
        Компонент 718
      </ce-light-sm-accordion718>
      <ce-light-sm-carousel719
        key="718"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightSmCarousel719', $event)"
        @secondary="handleSecondaryClick('LightSmCarousel719', $event)"
      >
        Компонент 719
      </ce-light-sm-carousel719>
      <ce-light-sm-form720
        key="719"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightSmForm720', $event)"
        @secondary="handleSecondaryClick('LightSmForm720', $event)"
      >
        Компонент 720
      </ce-light-sm-form720>
      <ce-light-sm-select721
        key="720"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightSmSelect721', $event)"
        @secondary="handleSecondaryClick('LightSmSelect721', $event)"
      >
        Компонент 721
      </ce-light-sm-select721>
      <ce-light-sm-textarea722
        key="721"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightSmTextarea722', $event)"
        @secondary="handleSecondaryClick('LightSmTextarea722', $event)"
      >
        Компонент 722
      </ce-light-sm-textarea722>
      <ce-light-sm-spinner723
        key="722"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightSmSpinner723', $event)"
        @secondary="handleSecondaryClick('LightSmSpinner723', $event)"
      >
        Компонент 723
      </ce-light-sm-spinner723>
      <ce-light-sm-breadcrumb724
        key="723"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightSmBreadcrumb724', $event)"
        @secondary="handleSecondaryClick('LightSmBreadcrumb724', $event)"
      >
        Компонент 724
      </ce-light-sm-breadcrumb724>
      <ce-light-sm-pagination725
        key="724"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightSmPagination725', $event)"
        @secondary="handleSecondaryClick('LightSmPagination725', $event)"
      >
        Компонент 725
      </ce-light-sm-pagination725>
      <ce-light-sm-navbar726
        key="725"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightSmNavbar726', $event)"
        @secondary="handleSecondaryClick('LightSmNavbar726', $event)"
      >
        Компонент 726
      </ce-light-sm-navbar726>
      <ce-light-sm-sidebar727
        key="726"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightSmSidebar727', $event)"
        @secondary="handleSecondaryClick('LightSmSidebar727', $event)"
      >
        Компонент 727
      </ce-light-sm-sidebar727>
      <ce-light-sm-footer728
        key="727"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightSmFooter728', $event)"
        @secondary="handleSecondaryClick('LightSmFooter728', $event)"
      >
        Компонент 728
      </ce-light-sm-footer728>
      <ce-light-sm-header729
        key="728"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightSmHeader729', $event)"
        @secondary="handleSecondaryClick('LightSmHeader729', $event)"
      >
        Компонент 729
      </ce-light-sm-header729>
      <ce-light-sm-menu730
        key="729"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightSmMenu730', $event)"
        @secondary="handleSecondaryClick('LightSmMenu730', $event)"
      >
        Компонент 730
      </ce-light-sm-menu730>
      <ce-light-sm-panel731
        key="730"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightSmPanel731', $event)"
        @secondary="handleSecondaryClick('LightSmPanel731', $event)"
      >
        Компонент 731
      </ce-light-sm-panel731>
      <ce-light-sm-dialog732
        key="731"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightSmDialog732', $event)"
        @secondary="handleSecondaryClick('LightSmDialog732', $event)"
      >
        Компонент 732
      </ce-light-sm-dialog732>
      <ce-light-sm-toast733
        key="732"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightSmToast733', $event)"
        @secondary="handleSecondaryClick('LightSmToast733', $event)"
      >
        Компонент 733
      </ce-light-sm-toast733>
      <ce-light-sm-notification734
        key="733"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightSmNotification734', $event)"
        @secondary="handleSecondaryClick('LightSmNotification734', $event)"
      >
        Компонент 734
      </ce-light-sm-notification734>
      <ce-light-sm-popover735
        key="734"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightSmPopover735', $event)"
        @secondary="handleSecondaryClick('LightSmPopover735', $event)"
      >
        Компонент 735
      </ce-light-sm-popover735>
      <ce-light-sm-calendar736
        key="735"
        variant="default"
        size="sm"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightSmCalendar736', $event)"
        @secondary="handleSecondaryClick('LightSmCalendar736', $event)"
      >
        Компонент 736
      </ce-light-sm-calendar736>
      <ce-light-sm-date-picker737
        key="736"
        variant="outlined"
        size="md"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightSmDatePicker737', $event)"
        @secondary="handleSecondaryClick('LightSmDatePicker737', $event)"
      >
        Компонент 737
      </ce-light-sm-date-picker737>
      <ce-light-sm-time-picker738
        key="737"
        variant="filled"
        size="lg"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightSmTimePicker738', $event)"
        @secondary="handleSecondaryClick('LightSmTimePicker738', $event)"
      >
        Компонент 738
      </ce-light-sm-time-picker738>
      <ce-light-sm-color-picker739
        key="738"
        variant="default"
        size="sm"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightSmColorPicker739', $event)"
        @secondary="handleSecondaryClick('LightSmColorPicker739', $event)"
      >
        Компонент 739
      </ce-light-sm-color-picker739>
      <ce-light-sm-file-upload740
        key="739"
        variant="outlined"
        size="md"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('LightSmFileUpload740', $event)"
        @secondary="handleSecondaryClick('LightSmFileUpload740', $event)"
      >
        Компонент 740
      </ce-light-sm-file-upload740>
      <ce-light-sm-rating741
        key="740"
        variant="filled"
        size="lg"
        custom-color="#2563eb"
        :show-actions="true"
        @click="handleComponentClick('LightSmRating741', $event)"
        @secondary="handleSecondaryClick('LightSmRating741', $event)"
      >
        Компонент 741
      </ce-light-sm-rating741>
      <ce-light-sm-search742
        key="741"
        variant="default"
        size="sm"
        custom-color="#dc2626"
        :show-actions="false"
        @click="handleComponentClick('LightSmSearch742', $event)"
        @secondary="handleSecondaryClick('LightSmSearch742', $event)"
      >
        Компонент 742
      </ce-light-sm-search742>
      <ce-light-sm-filter743
        key="742"
        variant="outlined"
        size="md"
        custom-color="#059669"
        :show-actions="true"
        @click="handleComponentClick('LightSmFilter743', $event)"
        @secondary="handleSecondaryClick('LightSmFilter743', $event)"
      >
        Компонент 743
      </ce-light-sm-filter743>
      <ce-light-sm-stepper744
        key="743"
        variant="filled"
        size="lg"
        custom-color="#d97706"
        :show-actions="false"
        @click="handleComponentClick('LightSmStepper744', $event)"
        @secondary="handleSecondaryClick('LightSmStepper744', $event)"
      >
        Компонент 744
      </ce-light-sm-stepper744>
      <ce-light-sm-timeline745
        key="744"
        variant="default"
        size="sm"
        custom-color="#7c3aed"
        :show-actions="true"
        @click="handleComponentClick('LightSmTimeline745', $event)"
        @secondary="handleSecondaryClick('LightSmTimeline745', $event)"
      >
        Компонент 745
      </ce-light-sm-timeline745>
      <ce-light-sm-chart746
        key="745"
        variant="outlined"
        size="md"
        custom-color="#2563eb"
        :show-actions="false"
        @click="handleComponentClick('LightSmChart746', $event)"
        @secondary="handleSecondaryClick('LightSmChart746', $event)"
      >
        Компонент 746
      </ce-light-sm-chart746>
      <ce-light-sm-grid747
        key="746"
        variant="filled"
        size="lg"
        custom-color="#dc2626"
        :show-actions="true"
        @click="handleComponentClick('LightSmGrid747', $event)"
        @secondary="handleSecondaryClick('LightSmGrid747', $event)"
      >
        Компонент 747
      </ce-light-sm-grid747>
      <ce-light-sm-layout748
        key="747"
        variant="default"
        size="sm"
        custom-color="#059669"
        :show-actions="false"
        @click="handleComponentClick('LightSmLayout748', $event)"
        @secondary="handleSecondaryClick('LightSmLayout748', $event)"
      >
        Компонент 748
      </ce-light-sm-layout748>
      <ce-light-sm-container749
        key="748"
        variant="outlined"
        size="md"
        custom-color="#d97706"
        :show-actions="true"
        @click="handleComponentClick('LightSmContainer749', $event)"
        @secondary="handleSecondaryClick('LightSmContainer749', $event)"
      >
        Компонент 749
      </ce-light-sm-container749>
      <ce-dark-sm-button750
        key="749"
        variant="filled"
        size="lg"
        custom-color="#7c3aed"
        :show-actions="false"
        @click="handleComponentClick('DarkSmButton750', $event)"
        @secondary="handleSecondaryClick('DarkSmButton750', $event)"
      >
        Компонент 750
      </ce-dark-sm-button750>
      
      <ce-base-button
        key="base"
        variant="primary"
        size="md"
        @click="handleComponentClick('BaseButton', $event)"
      >
        Базовый компонент
      </ce-base-button>
    </div>

    <div v-if="!showComponents" class="placeholder">
      <p>Компоненты скрыты для улучшения производительности</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PerformanceTest',
  data() {
    return {
      totalComponents: 751,
      renderTime: 0,
      fps: 0,
      isRunning: false,
      showComponents: false,
      frameCount: 0,
      startTime: 0
    }
  },
  methods: {
    async startTest() {
      this.isRunning = true;
      this.renderTime = 0;
      this.fps = 0;
      
      const start = performance.now();
      this.showComponents = true;
      
      // Ждем следующий кадр для точного измерения
      await this.$nextTick();
      
      requestAnimationFrame(() => {
        this.renderTime = Math.round(performance.now() - start);
        this.startFPSMeasurement();
        this.isRunning = false;
      });
    },
    
    startFPSMeasurement() {
      this.frameCount = 0;
      this.startTime = performance.now();
      
      const measureFrame = () => {
        this.frameCount++;
        
        if (this.frameCount >= 60) {
          const elapsed = performance.now() - this.startTime;
          this.fps = Math.round((this.frameCount / elapsed) * 1000);
        } else if (this.frameCount < 60) {
          requestAnimationFrame(measureFrame);
        }
      };
      
      requestAnimationFrame(measureFrame);
    },
    
    toggleComponents() {
      this.showComponents = !this.showComponents;
    },
    
    handleComponentClick(componentName, event) {
      console.log('Клик по компоненту: ' + componentName, event);
    },
    
    handleSecondaryClick(componentName, event) {
      console.log('Вторичное действие компонента: ' + componentName, event);
    }
  }
}
</script>

<style scoped>
.performance-test {
  padding: 2rem;
  max-width: 100%;
  margin: 0 auto;
}

.header {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.header h1 {
  margin: 0 0 1.5rem 0;
  color: #1f2937;
  font-size: 2rem;
  text-align: center;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  min-width: 120px;
}

.stat .label {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.stat .value {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.test-btn, .toggle-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.test-btn {
  background: #2563eb;
  color: white;
}

.test-btn:hover:not(:disabled) {
  background: #1d4ed8;
}

.test-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.toggle-btn {
  background: #059669;
  color: white;
}

.toggle-btn:hover {
  background: #047857;
}

.components-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
}

.placeholder {
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
  font-size: 1.125rem;
  background: #f9fafb;
  border-radius: 12px;
  margin-top: 2rem;
}

@media (max-width: 768px) {
  .performance-test {
    padding: 1rem;
  }
  
  .header {
    padding: 1.5rem;
  }
  
  .stats {
    gap: 1rem;
  }
  
  .controls {
    flex-direction: column;
    align-items: center;
  }
  
  .components-grid {
    grid-template-columns: 1fr;
  }
}
</style>