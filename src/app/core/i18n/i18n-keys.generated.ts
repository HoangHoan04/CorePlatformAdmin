// FILE TỰ SINH bởi scripts/extract-i18n-keys.mjs — KHÔNG sửa tay. Chạy lại: yarn i18n:extract
// Danh sách khóa dịch quét được từ mã nguồn (854 khóa).

export interface ExtractedI18nKey {
  key: string;
  /** File đầu tiên dùng khóa này */
  source: string;
}

export const EXTRACTED_I18N_KEYS: ExtractedI18nKey[] = [
  { key: 'auth.brand', source: 'src/app/layout/auth-layout/auth-layout.component.html' },
  { key: 'auth.brandSub', source: 'src/app/layout/auth-layout/auth-layout.component.html' },
  {
    key: 'auth.cancelAndLogout',
    source: 'src/app/pages/auth/change-password/change-password.component.html',
  },
  { key: 'auth.capsLockOn', source: 'src/app/pages/auth/login/login.component.html' },
  {
    key: 'auth.changePasswordDesc',
    source: 'src/app/pages/auth/change-password/change-password.component.html',
  },
  {
    key: 'auth.changePasswordFailed',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.ts',
  },
  {
    key: 'auth.changePasswordSuccess',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.ts',
  },
  {
    key: 'auth.changePasswordTitle',
    source: 'src/app/pages/auth/change-password/change-password.component.html',
  },
  {
    key: 'auth.confirmPassword',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.html',
  },
  {
    key: 'auth.confirmPasswordPlaceholder',
    source: 'src/app/pages/auth/change-password/change-password.component.html',
  },
  { key: 'auth.copyright', source: 'src/app/layout/auth-layout/auth-layout.component.html' },
  { key: 'auth.fillAllFields', source: 'src/app/layout/admin-layout/navbar/navbar.component.ts' },
  { key: 'auth.forgotHint', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.hidePassword', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.hideTenant', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.invalidCredentials', source: 'src/app/pages/auth/login/login.component.ts' },
  { key: 'auth.loginWithTenant', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.newPassword', source: 'src/app/layout/admin-layout/navbar/navbar.component.html' },
  { key: 'auth.oldPassword', source: 'src/app/layout/admin-layout/navbar/navbar.component.html' },
  {
    key: 'auth.oldPasswordPlaceholder',
    source: 'src/app/pages/auth/change-password/change-password.component.html',
  },
  { key: 'auth.passwordLabel', source: 'src/app/pages/auth/login/login.component.html' },
  {
    key: 'auth.passwordMismatch',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.ts',
  },
  { key: 'auth.passwordPlaceholder', source: 'src/app/pages/auth/login/login.component.html' },
  {
    key: 'auth.passwordPolicyHint',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.html',
  },
  { key: 'auth.passwordRequired', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.rememberMe', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.requestFailed', source: 'src/app/pages/auth/login/login.component.ts' },
  { key: 'auth.serverUnavailable', source: 'src/app/pages/auth/login/login.component.ts' },
  { key: 'auth.showPassword', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.signIn', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.signInSubtitle', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.signInTitle', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.signingIn', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.tenantCode', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.tenantCodeHint', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.tenantCodePlaceholder', source: 'src/app/pages/auth/login/login.component.html' },
  {
    key: 'auth.updatePassword',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.html',
  },
  { key: 'auth.usernameLabel', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.usernamePlaceholder', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.usernameRequired', source: 'src/app/pages/auth/login/login.component.html' },
  { key: 'auth.welcomeDesc', source: 'src/app/layout/auth-layout/auth-layout.component.html' },
  { key: 'auth.welcomeTitle', source: 'src/app/layout/auth-layout/auth-layout.component.html' },
  { key: 'comingSoon.days', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  { key: 'comingSoon.desc', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  { key: 'comingSoon.hours', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  { key: 'comingSoon.minutes', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  { key: 'comingSoon.seconds', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  { key: 'comingSoon.title', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  {
    key: 'common.actions.cancel',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'common.actions.close',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-detail/bank-detail.component.html',
  },
  {
    key: 'common.actions.create',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'common.actions.delete',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'common.actions.downloadTemplate',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actions.exportExcel',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actions.exportPdf',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actions.refresh',
    source: 'src/app/shared/components/filter-custom/filter-custom.types.ts',
  },
  {
    key: 'common.actions.save',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'common.actions.update',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actions.uploadExcel',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actions.uploadFile',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actions.view',
    source: 'src/app/shared/components/table-custom/table-custom.types.ts',
  },
  {
    key: 'common.actionsHeader',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'common.createdAt',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-detail/bank-detail.component.html',
  },
  {
    key: 'common.filter.chooseStatus',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'common.filter.clear',
    source: 'src/app/shared/components/filter-custom/filter-custom.types.ts',
  },
  {
    key: 'common.filter.fromDate',
    source: 'src/app/shared/components/filter-custom/filter-custom.component.html',
  },
  {
    key: 'common.filter.noCustomTemplate',
    source: 'src/app/shared/components/filter-custom/filter-custom.component.html',
  },
  {
    key: 'common.filter.search',
    source: 'src/app/shared/components/filter-custom/filter-custom.types.ts',
  },
  {
    key: 'common.filter.searchText',
    source: 'src/app/shared/components/filter-custom/filter-custom.types.ts',
  },
  {
    key: 'common.filter.searchTextPlaceholder',
    source: 'src/app/shared/components/filter-custom/filter-custom.types.ts',
  },
  {
    key: 'common.filter.title',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'common.filter.toDate',
    source: 'src/app/shared/components/filter-custom/filter-custom.component.html',
  },
  { key: 'common.goHome', source: 'src/app/pages/other/coming-soon/coming-soon.component.ts' },
  {
    key: 'common.import.allSuccess',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.column',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.completed',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.confirm',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.copyErrors',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.errorDetails',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.errorsCopied',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.failedRows',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.fileNotFound',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.finishing',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.headerNote',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.noImportUrl',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.noRows',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.noSheet',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.parsing',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.previewTitle',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.processing',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.readError',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.readFailed',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.readFileError',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.rowCount',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.sheet',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.successRows',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.systemError',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  { key: 'common.import.title', source: 'src/app/shared/services/excel-import.service.ts' },
  {
    key: 'common.import.totalRows',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.html',
  },
  {
    key: 'common.import.unknownError',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.import.uploading',
    source: 'src/app/shared/components/excel-import-modal/excel-import-modal.component.ts',
  },
  {
    key: 'common.loading',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'common.messages.activateAction',
    source: 'src/app/shared/services/action-confirm.service.ts',
  },
  {
    key: 'common.messages.activateContent',
    source: 'src/app/shared/services/action-confirm.service.ts',
  },
  {
    key: 'common.messages.activateErrorEntity',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.activateFailedEntity',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.activateSuccessNamed',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  { key: 'common.messages.cancel', source: 'src/app/shared/services/action-confirm.service.ts' },
  {
    key: 'common.messages.confirm',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'common.messages.confirmActivate',
    source: 'src/app/shared/services/action-confirm.service.ts',
  },
  {
    key: 'common.messages.confirmDeactivate',
    source: 'src/app/shared/services/action-confirm.service.ts',
  },
  { key: 'common.messages.createSuccess', source: 'src/app/core/services/i18n-message.service.ts' },
  {
    key: 'common.messages.deactivateAction',
    source: 'src/app/shared/services/action-confirm.service.ts',
  },
  {
    key: 'common.messages.deactivateContentLong',
    source: 'src/app/shared/services/action-confirm.service.ts',
  },
  {
    key: 'common.messages.deactivateErrorEntity',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.deactivateFailedEntity',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.deactivateSuccessNamed',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  { key: 'common.messages.deleteSuccess', source: 'src/app/core/services/i18n-message.service.ts' },
  {
    key: 'common.messages.entityNotFound',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelExportFailed',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelExportSuccess',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelImportFailed',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelImportPartial',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelImportSuccessEntity',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelTemplateFailed',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.excelTemplateSuccess',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  { key: 'common.messages.genericError', source: 'src/app/core/services/i18n-message.service.ts' },
  {
    key: 'common.messages.loadDetailFailed',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  {
    key: 'common.messages.loadListFailedEntity',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  { key: 'common.messages.saveSuccess', source: 'src/app/core/services/i18n-message.service.ts' },
  {
    key: 'common.messages.serverUnavailable',
    source: 'src/app/core/services/i18n-message.service.ts',
  },
  { key: 'common.messages.updateSuccess', source: 'src/app/core/services/i18n-message.service.ts' },
  {
    key: 'common.no',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'common.noData',
    source: 'src/app/shared/components/table-custom/table-custom.component.ts',
  },
  {
    key: 'common.status',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'common.statusActive',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'common.statusInactive',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'common.stt',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'common.updatedAt',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-detail/bank-detail.component.html',
  },
  {
    key: 'common.yes',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'configSetting.accordionMenu',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.backToTop',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.bodySize',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.boldText',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.borderRadius',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.clearCacheLogout',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.collapseSidebar',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.colorBlind',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.companyName',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.companyWebsite',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.configPosition',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.copiedMessage',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.copyConfig',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.copyrightYear',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.dragTabs',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.dynamicTitle',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.fixedFooter',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.fontFamily',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.fontWeight',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.gradientColor',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.grayscale',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.icpLink',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.icpNumber',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.italicText',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.language',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.layout.boxed',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.detached',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.horizontal',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.horizontalBox',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.horizontalOverlay',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.horizontalSingle',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.hovered',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.menuAside',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.modern',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.rtl',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.transparent',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.twoColumn',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layout.withoutHeader',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.layoutMode',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.maxTabs',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.navbarColor',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.pageLoader',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.pageProgress',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.pageTransition',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.persistTabs',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.positionLeft',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.positionRight',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.primaryColor',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.reset',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.showFooter',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.showMaximizeTab',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.showSidebar',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.showTabIcons',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.showTabs',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.sidebarCollapsedWidth',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.sidebarColor',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.sidebarPosition',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.sidebarWidth',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.solidColor',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.effects',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.footer',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.general',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.interface',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.layout',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.sidebar',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tab.tabs',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tabStyle',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.tabStyleCard',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.tabStyleChrome',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.tabStyleIcon',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.tabStyleSimple',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.theme',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.themeDark',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.themeLight',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.themeSystem',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.title',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.titleSize',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.transition.bounce',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.fade',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.fadeDown',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.fadeSide',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.fadeUp',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.fadeZoom',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.flipX',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.flipY',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.rotate',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.slideDown',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.slideLeft',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.slideRight',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.slideUp',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.zoomIn',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transition.zoomOut',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.ts',
  },
  {
    key: 'configSetting.transitionEffect',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.uppercaseText',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.watermark',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'configSetting.watermarkText',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  { key: 'enums.actionType.activate', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.approve', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.cancel', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.create', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.deactivate', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.delete', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.edit', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.importExcel', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.lock', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.login', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.logout', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.register', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.reject', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.restore', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.sendApprove', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.sync', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.unlock', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.update', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.actionType.uploadFile', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.adminUnitLevel.level1', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitLevel.level2', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitLevel.level3', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitMappingType.MERGE', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  {
    key: 'enums.adminUnitMappingType.PARTIAL',
    source: 'src/app/core/constants/enums/mdm.enums.ts',
  },
  { key: 'enums.adminUnitMappingType.RENAME', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitMappingType.SPLIT', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitType.CENTRAL_CITY', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitType.COMMUNE', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitType.DISTRICT', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitType.PROVINCE', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  {
    key: 'enums.adminUnitType.PROVINCIAL_CITY',
    source: 'src/app/core/constants/enums/mdm.enums.ts',
  },
  { key: 'enums.adminUnitType.SPECIAL_ZONE', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitType.TOWN', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.adminUnitType.TOWNSHIP', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  {
    key: 'enums.adminUnitType.URBAN_DISTRICT',
    source: 'src/app/core/constants/enums/mdm.enums.ts',
  },
  { key: 'enums.adminUnitType.WARD', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.daysOfWeek.fri', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.daysOfWeek.mon', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.daysOfWeek.sat', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.daysOfWeek.sun', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.daysOfWeek.thu', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.daysOfWeek.tue', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.daysOfWeek.wed', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.exchangeRateType.ACCOUNTING', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.exchangeRateType.BUY_CASH', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  {
    key: 'enums.exchangeRateType.BUY_TRANSFER',
    source: 'src/app/core/constants/enums/mdm.enums.ts',
  },
  { key: 'enums.exchangeRateType.CENTRAL', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.exchangeRateType.SELL', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.exchangeRateType.TRANSFER', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.gender.female', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.gender.male', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.gender.other', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.april', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.august', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.december', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.february', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.january', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.july', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.june', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.march', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.may', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.november', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.october', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.month.september', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.statusFilter.active', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.statusFilter.all', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.statusFilter.inactive', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.symbolPosition.PREFIX', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.symbolPosition.SUFFIX', source: 'src/app/core/constants/enums/mdm.enums.ts' },
  { key: 'enums.yesNoFilter.all', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.yesNoFilter.no', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'enums.yesNoFilter.yes', source: 'src/app/core/constants/enums/enumData.ts' },
  { key: 'error.403Desc', source: 'src/app/pages/other/access-denied/access-denied.component.ts' },
  { key: 'error.403Title', source: 'src/app/pages/other/access-denied/access-denied.component.ts' },
  { key: 'error.404Desc', source: 'src/app/pages/other/not-found/not-found.component.ts' },
  { key: 'error.404Title', source: 'src/app/pages/other/not-found/not-found.component.ts' },
  { key: 'error.500Desc', source: 'src/app/pages/other/server-error/server-error.component.ts' },
  { key: 'error.500Title', source: 'src/app/pages/other/server-error/server-error.component.ts' },
  { key: 'error.goBack', source: 'src/app/pages/other/access-denied/access-denied.component.ts' },
  { key: 'error.goHome', source: 'src/app/pages/other/access-denied/access-denied.component.ts' },
  { key: 'error.tryAgain', source: 'src/app/pages/other/server-error/server-error.component.ts' },
  {
    key: 'fullscreen.enter',
    source: 'src/app/layout/admin-layout/fullscreen/fullscreen.component.html',
  },
  {
    key: 'fullscreen.exit',
    source: 'src/app/layout/admin-layout/fullscreen/fullscreen.component.html',
  },
  { key: 'home.chart.empty', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.chart.failed', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.chart.success', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.chart.title', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.goodAfternoon', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.goodEvening', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.goodMorning', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.goodNoon', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.lastDays', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.loadFailed', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.modules.active', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.modules.core', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.modules.inactive', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.modules.title', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.client', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.empty', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.event', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.ip', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.time', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.title', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.recent.user', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.refresh', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.retry', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.stats.branches', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.companies', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.departments', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.modules', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.modulesHint', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.roles', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.sessions', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.sessionsHint', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.tenants', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.tenantsHint', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.users', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.stats.usersHint', source: 'src/app/pages/main/home/home.component.ts' },
  { key: 'home.subtitlePlatform', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.subtitleTenant', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.connected', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.database', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.disconnected', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.enabled', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.lastMigration', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.migrationStatus', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.migrations', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.notInstalled', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.pgvectorHint', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.server', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.title', source: 'src/app/pages/main/home/home.component.html' },
  { key: 'home.system.updatedAt', source: 'src/app/pages/main/home/home.component.html' },
  {
    key: 'i18n.language.code',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.codeInvalid',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.createTitle',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.dateFormat',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.decimalSeparator',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.default',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.defaultHint',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.deleteContent',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.deleteTitle',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.direction',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.editTitle',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.entityName',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.filterStatus',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.goTranslations',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.groupSeparator',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.isActive',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.isDefault',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.name',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.nameRequired',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.nativeName',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.nativeNameRequired',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.preset',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.presetPlaceholder',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.progress',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.searchCode',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.searchName',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.setDefault',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.setDefaultContent',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.setDefaultTitle',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.sortOrder',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.html',
  },
  {
    key: 'i18n.language.status',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.language.translateMissing',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'i18n.translation.addKey',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.allLanguages',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.allNamespaces',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.allStatus',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.chooseFile',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.chooseLanguage',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.copied',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.copyFromDefault',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.copyKey',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.deleteKeyContent',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.deleteKeyTitle',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.description',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.discard',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.discardContent',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.discardTitle',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.editKey',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.emptyHint',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.entityName',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.exportJson',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.importAction',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importChooseFile',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.importCreateKeys',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importFile',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importHint',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importInvalidFile',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.importJson',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importOverwrite',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importPreview',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.importResult',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.key',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.keyInvalid',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.language',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.namespace',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.noKeys',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.notTranslated',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.platforms',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.saveChanges',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.saveResult',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.search',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.searchPlaceholder',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.status',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.statusMissing',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.statusTranslated',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.statusUnreviewed',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.sync',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.syncDoneContent',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.syncDoneTitle',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'i18n.translation.totalKeys',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.unreviewedHint',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.unsaved',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.values',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.html',
  },
  {
    key: 'i18n.translation.visibleLanguages',
    source: 'src/app/pages/main/config/i18n/translation-manager/translation-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.allUnits',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.html',
  },
  {
    key: 'mdm.adminUnit.childCount',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.chooseCountry',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.chooseEffective',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.chooseLevel',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.chooseUnitType',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.code',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.codeInvalid',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.coordinates',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.countryCode',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.countryRequired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.createTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.detailTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.editTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.effective',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.effectiveFrom',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.effectiveNow',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.effectiveTo',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.effectiveToInvalid',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.entityName',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.expired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.fullName',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.fullNameHint',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.isActive',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.latitude',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.latitudeInvalid',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.level',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.lockedHint',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.longitude',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.longitudeInvalid',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.mappingHistory',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.name',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.nameEn',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.nameRequired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.noMapping',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.parent',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.parentHint',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.path',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-detail/administrative-unit-detail.component.html',
  },
  {
    key: 'mdm.adminUnit.phoneAreaCode',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.phoneAreaCodeInvalid',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.postalCode',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.present',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.html',
  },
  {
    key: 'mdm.adminUnit.searchCode',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.searchName',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnit.searchParent',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.sortOrder',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.unitType',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.unitTypeRequired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/add-or-update-administrative-unit/add-or-update-administrative-unit.component.html',
  },
  {
    key: 'mdm.adminUnit.viewChildren',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-manager/administrative-unit-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.chooseMappingType',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.countryCode',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.createTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.deleteContent',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.deleteTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.detailTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-detail/administrative-unit-mapping-detail.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.editTitle',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.effectiveDate',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.effectiveDateRequired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.entityName',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.keyword',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.legalReference',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.mappingType',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.newUnit',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.newUnitRequired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.note',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.oldUnit',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.oldUnitRequired',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.adminUnitMapping.sameUnit',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.searchKeyword',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/administrative-unit-mapping-manager.component.ts',
  },
  {
    key: 'mdm.adminUnitMapping.searchUnit',
    source:
      'src/app/pages/main/mdm/geography/administrative-unit-mapping-manager/add-or-update-administrative-unit-mapping/add-or-update-administrative-unit-mapping.component.html',
  },
  {
    key: 'mdm.bank.bin',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.binInvalid',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.code',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.codeInvalid',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.countryCode',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.createTitle',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.detailTitle',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-detail/bank-detail.component.html',
  },
  {
    key: 'mdm.bank.editTitle',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.entityName',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'mdm.bank.isActive',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.logoLoadFailed',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.logoUrl',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.logoUrlInvalid',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.name',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.nameRequired',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.searchCode',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'mdm.bank.searchName',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'mdm.bank.shortName',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.shortNameRequired',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.supportsVietqr',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.swiftCode',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.bank.swiftCodeInvalid',
    source:
      'src/app/pages/main/mdm/currency/bank-manager/add-or-update-bank/add-or-update-bank.component.html',
  },
  {
    key: 'mdm.country.alpha3Code',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.alpha3CodeInvalid',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.code',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.codeInvalid',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.createTitle',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.currencyCode',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.detailTitle',
    source:
      'src/app/pages/main/mdm/geography/country-manager/country-detail/country-detail.component.html',
  },
  {
    key: 'mdm.country.editTitle',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.entityName',
    source: 'src/app/pages/main/mdm/geography/country-manager/country-manager.component.ts',
  },
  {
    key: 'mdm.country.flagEmoji',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.isActive',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.name',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.nameEn',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.nameEnRequired',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.nameRequired',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.numericCode',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.numericCodeInvalid',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.phoneCode',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.phoneCodeInvalid',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.country.searchCode',
    source: 'src/app/pages/main/mdm/geography/country-manager/country-manager.component.ts',
  },
  {
    key: 'mdm.country.searchName',
    source: 'src/app/pages/main/mdm/geography/country-manager/country-manager.component.ts',
  },
  {
    key: 'mdm.country.sortOrder',
    source:
      'src/app/pages/main/mdm/geography/country-manager/add-or-update-country/add-or-update-country.component.html',
  },
  {
    key: 'mdm.currency.code',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.codeInvalid',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.createTitle',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.decimalPlaces',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.decimalPlacesInvalid',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.detailTitle',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/currency-detail/currency-detail.component.html',
  },
  {
    key: 'mdm.currency.editTitle',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.entityName',
    source: 'src/app/pages/main/mdm/currency/currency-manager/currency-manager.component.ts',
  },
  {
    key: 'mdm.currency.isActive',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.name',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.nameRequired',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.numericCode',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.numericCodeInvalid',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.preview',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.roundingUnit',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.roundingUnitInvalid',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.searchCode',
    source: 'src/app/pages/main/mdm/currency/currency-manager/currency-manager.component.ts',
  },
  {
    key: 'mdm.currency.searchName',
    source: 'src/app/pages/main/mdm/currency/currency-manager/currency-manager.component.ts',
  },
  {
    key: 'mdm.currency.sortOrder',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.symbol',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.symbolPosition',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.currency.symbolRequired',
    source:
      'src/app/pages/main/mdm/currency/currency-manager/add-or-update-currency/add-or-update-currency.component.html',
  },
  {
    key: 'mdm.exchangeRate.chooseCurrency',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.chooseRateType',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.createTitle',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.deleteContent',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.deleteTitle',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.detailTitle',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-detail/exchange-rate-detail.component.html',
  },
  {
    key: 'mdm.exchangeRate.editTitle',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.effectiveAt',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.effectiveAtRequired',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.entityName',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.fromCurrency',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.note',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.pair',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.rate',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.rateInvalid',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.rateType',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.sameCurrency',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.ts',
  },
  {
    key: 'mdm.exchangeRate.scope',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.searchSource',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-manager.component.ts',
  },
  {
    key: 'mdm.exchangeRate.shared',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-detail/exchange-rate-detail.component.html',
  },
  {
    key: 'mdm.exchangeRate.source',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.sourceHint',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.swap',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  {
    key: 'mdm.exchangeRate.tenantOwn',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/exchange-rate-detail/exchange-rate-detail.component.html',
  },
  {
    key: 'mdm.exchangeRate.toCurrency',
    source:
      'src/app/pages/main/mdm/currency/exchange-rate-manager/add-or-update-exchange-rate/add-or-update-exchange-rate.component.html',
  },
  { key: 'menu.ai', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.clients', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.ai.clients.gateway_clients',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.ai.clients.quotas', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.conversations', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.ai.conversations.conversations',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.ai.conversations.messages',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.ai.knowledge', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.knowledge.kb_chunks', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.ai.knowledge.kb_documents',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.ai.knowledge.knowledge_base_access',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.ai.knowledge.knowledge_bases',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.ai.models', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.ai.models.model_alias_targets',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.ai.models.model_aliases', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.models.models', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.ai.models.provider_credentials',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.ai.models.providers', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.prompts', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.ai.prompts.guardrail_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.ai.prompts.prompt_guardrails',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.ai.prompts.prompt_templates',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.ai.prompts.prompt_versions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.ai.usage', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.usage.usage_daily', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.ai.usage.usage_logs', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.audit', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.audit.apiRequests', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.audit.apiRequests.api_request_logs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.audit.dataChanges', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.audit.dataChanges.audit_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.audit.dataChanges.data_change_logs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.audit.security', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.audit.security.login_logs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.audit.security.security_events',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.config', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.config.featureFlags', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.config.featureFlags.feature_flag_rules',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.config.featureFlags.feature_flags',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.config.i18n', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.config.i18n.languages', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.config.i18n.translations',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.config.settings', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.config.settings.setting_definitions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.config.settings.setting_values',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.core', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.core.database', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.core.system', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.gateway', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.gateway.errorCodes', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.gateway.errorCodes.error_codes',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.gateway.policies', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.gateway.policies.cors_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.gateway.policies.rate_limit_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.gateway.policies.security_header_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.gateway.policies.tenant_rate_limits',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.gateway.routing', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.gateway.routing.clusters',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.gateway.routing.destinations',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.gateway.routing.routes', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.iam', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.iam.clients', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.iam.clients.api_scopes', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.clients.oauth_clients',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.clients.signing_keys',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.credentials', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.credentials.password_histories',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.credentials.user_recovery_codes',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.credentials.verification_tokens',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.permissions', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.iam.permissions.modules', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.permissions.permission_actions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.permissions.permissions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.permissions.resources',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.roles', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.roles.role_permission_scopes',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.roles.role_permissions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.roles.roles', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.iam.securityPolicies', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.securityPolicies.security_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.sessions', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.sessions.refresh_tokens',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.sessions.revoked_access_tokens',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.sessions.user_devices',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.sessions.user_sessions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.users', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.iam.users.user_external_logins',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.users.user_org_assignments',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.iam.users.user_permission_overrides',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.iam.users.user_roles', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.iam.users.users', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.integration', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.integration.apiKeys', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.integration.apiKeys.api_keys',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.integration.connections', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.integration.connections.connections',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.connections.external_mappings',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.integration.events', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.integration.events.event_subscriptions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.events.event_types',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.events.inbox_messages',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.events.outbox_messages',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.integration.webhooks', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.integration.webhooks.inbound_requests',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.webhooks.inbound_sources',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.webhooks.webhook_deliveries',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.integration.webhooks.webhook_endpoints',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.job', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.job.definitions', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.job.definitions.definitions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.job.definitions.executions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.job.definitions.tenant_overrides',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.mdm', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.calendar', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.calendar.holidays', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.mdm.calendar.work_calendar_exceptions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.mdm.calendar.work_calendar_weekdays',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.mdm.calendar.work_calendars',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.mdm.currency', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.currency.banks', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.currency.currencies', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.mdm.currency.exchange_rates',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.mdm.geography', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.mdm.geography.administrative_unit_mappings',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.mdm.geography.administrative_units',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.mdm.geography.countries', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.numbering', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.mdm.numbering.document_types',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.mdm.numbering.numbering_counters',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.mdm.numbering.numbering_rules',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.mdm.tax', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.tax.tax_rates', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.tax.tax_types', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.uom', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.uom.uom_categories', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.uom.uom_conversions', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.mdm.uom.uoms', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.monitor', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.monitor.incidents', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.monitor.incidents.incidents',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.monitor.services', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.monitor.services.health_checks',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.monitor.services.services',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.notify', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.notify.channels', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.notify.channels.device_tokens',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.channels.push_configs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.channels.smtp_configs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.notify.history', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.notify.history.deliveries',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.history.delivery_attachments',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.history.notifications',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.history.user_notifications',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.history.user_preferences',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.notify.templates', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.notify.templates.event_types',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.notify.templates.templates',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.org', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.org.structure', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.org.structure.branches', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.org.structure.companies', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.org.structure.departments',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.org.tenants', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.org.tenants.tenant_modules',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.org.tenants.tenants', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.storage', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.storage.config', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.storage.config.buckets', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.storage.config.providers',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.storage.config.upload_policies',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.storage.files', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.storage.files.file_access_logs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.storage.files.file_share_links',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.storage.files.file_variants',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.storage.files.files', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.workflow', source: 'src/app/core/constants/common/routes.config.ts' },
  { key: 'menu.workflow.delegations', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.workflow.delegations.delegations',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.workflow.design', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.workflow.design.definition_versions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.workflow.design.definitions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.workflow.design.step_approvers',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.workflow.design.steps', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.workflow.design.transitions',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.workflow.runtime', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'menu.workflow.runtime.action_logs',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.workflow.runtime.instance_steps',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  {
    key: 'menu.workflow.runtime.instances',
    source: 'src/app/core/constants/common/routes.config.ts',
  },
  { key: 'menu.workflow.runtime.tasks', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'navbar.changeLanguage',
    source: 'src/app/layout/admin-layout/change-language/change-language.component.html',
  },
  {
    key: 'navbar.changePassword',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.html',
  },
  {
    key: 'navbar.changePasswordTitle',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.html',
  },
  {
    key: 'navbar.changeTheme',
    source: 'src/app/layout/admin-layout/toggle-theme/toggle-theme.component.html',
  },
  { key: 'navbar.logout', source: 'src/app/layout/admin-layout/navbar/navbar.component.html' },
  {
    key: 'navbar.platformAdmin',
    source: 'src/app/layout/admin-layout/navbar/navbar.component.html',
  },
  {
    key: 'navbar.quickSearch',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  { key: 'routes.home', source: 'src/app/core/constants/common/routes.config.ts' },
  {
    key: 'search.clearAll',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.navigate',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.noRecent',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.noResults',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.placeholder',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.popularPages',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.recentSearches',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.results',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.select',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'search.tryAnother',
    source: 'src/app/layout/admin-layout/search-box/search-box.component.html',
  },
  {
    key: 'table.action.activate',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'table.action.deactivate',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'table.action.delete',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'table.action.edit',
    source: 'src/app/pages/main/config/i18n/language-manager/language-manager.component.ts',
  },
  {
    key: 'table.action.viewDetail',
    source: 'src/app/pages/main/mdm/currency/bank-manager/bank-manager.component.ts',
  },
  {
    key: 'table.columnConfigTitle',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.columnSettings',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.densityComfortable',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.densityCompact',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.densityDefault',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.firstPage',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.fontWeightLight',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'table.fontWeightMedium',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'table.fontWeightNormal',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'table.fontWeightSemibold',
    source: 'src/app/layout/admin-layout/config-setting/config-setting.component.html',
  },
  {
    key: 'table.lastPage',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.nextPage',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.pageSizeLabel',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.paginationSummary',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.prevPage',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  {
    key: 'table.refresh',
    source: 'src/app/shared/components/table-custom/table-custom.component.html',
  },
  { key: 'tabsBar.close', source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html' },
  {
    key: 'tabsBar.closeAll',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.closeCurrent',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.closeLeft',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.closeOther',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.closeRight',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.duplicate',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.maximize',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  { key: 'tabsBar.pin', source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html' },
  {
    key: 'tabsBar.refresh',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.refreshAll',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  {
    key: 'tabsBar.restore',
    source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html',
  },
  { key: 'tabsBar.unpin', source: 'src/app/layout/admin-layout/tabs-bar/tabs-bar.component.html' },
];
