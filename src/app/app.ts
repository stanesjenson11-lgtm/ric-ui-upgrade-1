import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface IncomeRow {
  label: string;
  currentPlan: string;
  proposedPlan: string;
  difference: string;
  diffType: 'positive' | 'zero' | 'negative';
  isBold?: boolean;
}

interface YearlyRow {
  year: number;
  taxAmount: string;
  taxBracket: string;
  qcd: string;
  monthlyIncomeReplaced: string;
  netMonthlyIncome: string;
  medicarePremium: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  planName = signal('');

  currentPlanYear = signal('2026 (zach at 4)');
  proposedPlanYear = signal('2026 (zach at 4)');

  currentRmdOption = signal('plan1 (Feb 11)');
  currentSsOption = signal('Claim Early');
  currentPrimaryBenefitDate = signal('06/05/2084');
  currentSecondaryBenefitDate = signal('');

  proposedRmdOption = signal('plan1 (Feb 11)');
  proposedSsOption = signal('Claim Early');
  proposedPrimaryBenefitDate = signal('06/05/2084');
  proposedSecondaryBenefitDate = signal('');

  longTermCareEnabled = signal(false);

  grossIncomeRows: IncomeRow[] = [
    { label: 'Social Security', currentPlan: '$0', proposedPlan: '$0', difference: '$0', diffType: 'zero' },
    { label: 'W2 or Other Income/Annual', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Pension', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'IRA Distribution [income]', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'IRA Distribution [roth conversion]', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'RMD from IRA(s)', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Roth Distribution [non-taxable]', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Capital gains', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'All Other Incomes', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Interest/Dividends', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'QCD', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Total Gross Income', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive', isBold: true },
  ];

  taxableIncomeRows: IncomeRow[] = [
    { label: 'Social Security', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'W2 or Other Income/Annual', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Pension', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'IRA Distribution [income]', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'IRA Distribution [roth conversion]', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'RMD from IRA(s)', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Roth Distribution [non-taxable]', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Capital gains', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'All Other Incomes', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Interest/Dividends', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Less Exemptions', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Less Deductions', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Total Taxable Income', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive', isBold: true },
    { label: 'Inflation Rate %', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Federal Tax Bracket %', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Federal Tax Amount', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'State Tax Bracket %', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'State Tax Amount', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Medicare Premium', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Total Tax Amount', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive', isBold: true },
    { label: 'Net Monthly Income', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: '% Monthly Income Replaced', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
    { label: 'Tax Across Lifespan', currentPlan: '$10,000', proposedPlan: '$12,000', difference: '$2,000', diffType: 'positive' },
  ];

  currentYearlyRows: YearlyRow[] = [];
  proposedYearlyRows: YearlyRow[] = [];

  onCalculate() {
    // placeholder
  }

  onReset() {
    // placeholder
  }
}
