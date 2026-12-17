import { ModuleManager } from 'igniteui-webcomponents-core';
import { IgcDataBindingEventArgs, IgcDataGridModule, IgcNumericColumnComponent } from 'igniteui-webcomponents-grids';
import { IgcDataGridComponent } from 'igniteui-webcomponents-grids';

ModuleManager.register(
    IgcDataGridModule,
);

export class DataGridOverview {

    private grid: IgcDataGridComponent;

    constructor() {
        this.grid = document.getElementById('grid') as IgcDataGridComponent;
        this.grid.dataSource = [
            { "ProductId": 0, "ProductName": "えんぴつ", "StockedAmount": 50 },
            { "ProductId": 1, "ProductName": "3色ボールペン", "StockedAmount": 31 },
            { "ProductId": 2, "ProductName": "のり", "StockedAmount": 37 },
            { "ProductId": 3, "ProductName": "定規", "StockedAmount": 6 },
            { "ProductId": 4, "ProductName": "リングファイル", "StockedAmount": 62 },
            { "ProductId": 5, "ProductName": "ノート", "StockedAmount": 59 },
            { "ProductId": 6, "ProductName": "筆箱", "StockedAmount": 94 },
            { "ProductId": 7, "ProductName": "消しゴム", "StockedAmount": 4 },
            { "ProductId": 8, "ProductName": "マジックペン", "StockedAmount": 21 },
            { "ProductId": 9, "ProductName": "ネックストラップ", "StockedAmount": 38 },
        ];
    }
}

new DataGridOverview();
