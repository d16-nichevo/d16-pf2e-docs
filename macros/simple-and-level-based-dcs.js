// This macro displays a dialog with a table of simple
// and level-based DCs. You don't need to make any changes
// to the code below.

let dcContent = `
<style>
    table.d16-dc-table th {
        color: white;
        background-color: black;
    }
    table.d16-dc-table td {
        color: white;
    }
    table.d16-dc-table th:not(:first-of-type),
    table.d16-dc-table td:not(:first-of-type) {
        padding-left: 5px;
        padding-right: 5px;
    }
    table.d16-dc-table tr.untrained:nth-child(odd) {
        background-color: #424242;
    }
    table.d16-dc-table tr.untrained:nth-child(even) {
        background-color: #585858;
    }
    table.d16-dc-table tr.trained:nth-child(odd) {
        background-color: #171f69;
    }
    table.d16-dc-table tr.trained:nth-child(even) {
        background-color: #353a73;
    }
    table.d16-dc-table tr.expert:nth-child(odd) {
        background-color: #3c005e;
    }
    table.d16-dc-table tr.expert:nth-child(even) {
        background-color: #4b2b6c;
    }
    table.d16-dc-table tr.master:nth-child(odd) {
        background-color: #654300;
    }
    table.d16-dc-table tr.master:nth-child(even) {
        background-color: #6c5336;
    }
    table.d16-dc-table tr.legendary:nth-child(odd) {
        background-color: #5e0000;
    }
    table.d16-dc-table tr.legendary:nth-child(even) {
        background-color: #692334;
    }
    table.d16-dc-table th:nth-of-type(2),
    table.d16-dc-table td:nth-of-type(2) {
        padding-left: 0;
        text-align: center;
    }
    table.d16-dc-table tr:nth-child(odd) td:nth-of-type(2) {
        background-color: #333;
    }
    table.d16-dc-table tr:nth-child(even) td:nth-of-type(2) {
        background-color: #444;
    }
    table.d16-dc-table tr:hover td {
        color: black !important;
        background-color: yellow !important;
    }
</style>
<table class="d16-dc-table">
    <thead>
        <tr>
            <th>Simple</th>
            <th>DC</th>
            <th>Level</th>
            <th>Spell Rank</th>
        </tr>
    </thead>
    <tbody>
        <tr class="untrained"><td>Untrained</td><td>10</td><td></td><td></td></tr>
        <tr class="untrained"><td></td><td>14</td><td>0</td><td></td></tr>
        <tr class="trained"><td>Trained</td><td>15</td><td>1</td><td>1st</td></tr>
        <tr class="trained"><td></td><td>16</td><td>2</td><td></td></tr>
        <tr class="trained"><td></td><td>18</td><td>3</td><td>2nd</td></tr>
        <tr class="trained"><td></td><td>19</td><td>4</td><td></td></tr>
        <tr class="expert"><td>Expert</td><td>20</td><td>5</td><td>3rd</td></tr>
        <tr class="expert"><td></td><td>22</td><td>6</td><td></td></tr>
        <tr class="expert"><td></td><td>23</td><td>7</td><td>4th</td></tr>
        <tr class="expert"><td></td><td>24</td><td>8</td><td></td></tr>
        <tr class="expert"><td></td><td>26</td><td>9</td><td>5th</td></tr>
        <tr class="master"><td>Master</td><td>27</td><td>10</td><td></td></tr>
        <tr class="master"><td></td><td>28</td><td>11</td><td>6th</td></tr>
        <tr class="master"><td></td><td>30</td><td>12</td><td></td></tr>
        <tr class="master"><td></td><td>31</td><td>13</td><td>7th</td></tr>
        <tr class="master"><td></td><td>32</td><td>14</td><td></td></tr>
        <tr class="master"><td></td><td>34</td><td>15</td><td>8th</td></tr>
        <tr class="legendary"><td>Legendary</td><td>35</td><td>16</td><td></td></tr>
        <tr class="legendary"><td></td><td>36</td><td>17</td><td>9th</td></tr>
        <tr class="legendary"><td></td><td>38</td><td>18</td><td></td></tr>
        <tr class="legendary"><td></td><td>39</td><td>19</td><td></td></tr>
        <tr class="legendary"><td></td><td>40</td><td>20</td><td>10th</td></tr>
        <tr class="legendary"><td></td><td>42</td><td>21</td><td></td></tr>
        <tr class="legendary"><td></td><td>44</td><td>22</td><td></td></tr>
        <tr class="legendary"><td></td><td>46</td><td>23</td><td></td></tr>
        <tr class="legendary"><td></td><td>48</td><td>24</td><td></td></tr>
        <tr class="legendary"><td></td><td>50</td><td>25</td><td></td></tr>
    </tbody>
</table>
`;

if (window.d16SimpleAndLevelBasedDcsDialog && window.d16SimpleAndLevelBasedDcsDialog.rendered) {
    window.d16SimpleAndLevelBasedDcsDialog.close();
    window.d16SimpleAndLevelBasedDcsDialog = null;
} else {
d = new Dialog({});
d.data.title = "Simple and Level-Based DCs";
d.data.content = dcContent;
d.position.width = 300;
d.data.buttons = {};
window.d16SimpleAndLevelBasedDcsDialog = d;
window.d16SimpleAndLevelBasedDcsDialog.render(true);
}