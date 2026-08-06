<!DOCTYPE html>
<html>
<head>
    <title>MIRAMS System Summary Report</title>
    <style>
        body { font-family: sans-serif; font-size: 12px; color: #333; }
        .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #2563eb; padding-bottom: 10px; }
        .title { font-size: 18px; font-weight: bold; color: #1e293b; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
        th { background-color: #f1f5f9; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <div class="title">MIRAMS Enterprise Asset & Operations Report</div>
        <p>Electronics Manufacturing Division • Generated: {{ $generated_at }}</p>
    </div>

    <h3>1. Company Asset Inventory Overview</h3>
    <table>
        <thead>
            <tr>
                <th>Code</th>
                <th>Asset Name</th>
                <th>Category</th>
                <th>Department</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @foreach($assets as $asset)
            <tr>
                <td>{{ $asset->asset_code }}</td>
                <td>{{ $asset->name }}</td>
                <td>{{ $asset->category->name ?? 'N/A' }}</td>
                <td>{{ $asset->department->name ?? 'N/A' }}</td>
                <td>{{ $asset->status }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>