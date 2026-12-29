# Extracts the pre-tax national income shares by tenth (variable sptinc992j, equal-split adults) of every country from the WID bulk file into data/raw/wid/sptinc_deciles.csv.
# The zip is untrusted data: it is only read, never run. Source: https://wid.world/bulk_download/wid_all_data.zip
import csv, io, sys, zipfile
z = zipfile.ZipFile('data/raw/wid/wid_all_data.zip')
open('data/raw/wid/WID_countries.csv', 'wb').write(z.read('WID_countries.csv'))
out = open('data/raw/wid/sptinc_deciles.csv', 'w', newline='')
w = csv.writer(out); w.writerow(['alpha2', 'variable', 'percentile', 'year', 'value'])
wanted = {f'p{a}p{a+10}' for a in range(0, 100, 10)}
for name in z.namelist():
    if not name.startswith('WID_data_') or '-' in name[9:-4]:
        continue
    cc = name[9:-4]
    with z.open(name) as f:
        for row in csv.reader(io.TextIOWrapper(f, encoding='utf-8'), delimiter=';'):
            if len(row) > 5 and row[1] == 'sptinc992j' and row[2] in wanted:
                w.writerow([cc, row[1], row[2], row[3], row[4]])
out.close()
