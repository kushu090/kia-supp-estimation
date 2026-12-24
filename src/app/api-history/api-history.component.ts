import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ApiHistoryService,
  ApiHistoryRecord
} from '../services/api-history.service';

@Component({
  selector: 'app-api-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './api-history.html',
  styleUrls: ['./api-history.css']
})
export class ApiHistoryComponent implements OnInit {

  records: ApiHistoryRecord[] = [];
  selectedRecord: ApiHistoryRecord | null = null;

  searchText = '';
  selectedOem = 'ALL';
  selectedStatus = 'ALL';

  constructor(
    private historyService: ApiHistoryService
  ) {}

  ngOnInit(): void {
    this.historyService.history$.subscribe(records => {
      this.records = records;
    });
  }

  get filteredRecords(): ApiHistoryRecord[] {

    return this.records.filter(record => {

      const matchesSearch =
        record.apiName.toLowerCase().includes(
          this.searchText.toLowerCase()
        ) ||
        record.claimNo.toLowerCase().includes(
          this.searchText.toLowerCase()
        );

      const matchesOem =
        this.selectedOem === 'ALL' ||
        record.oem === this.selectedOem;

      const matchesStatus =
        this.selectedStatus === 'ALL' ||
        record.status === this.selectedStatus;

      return matchesSearch && matchesOem && matchesStatus;
    });
  }

  viewDetails(record: ApiHistoryRecord): void {
    this.selectedRecord = record;
  }

  closeDetails(): void {
    this.selectedRecord = null;
  }

  clearHistory(): void {

    if (confirm('Delete all API history from this browser?')) {
      this.historyService.clearHistory();
      this.selectedRecord = null;
    }
  }

  formatJson(value: unknown): string {
    return JSON.stringify(value, null, 2);
  }
} 