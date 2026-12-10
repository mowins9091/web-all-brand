-- Data awal (hasil generate dari src/data/seed.js). Harga & spesifikasi = perkiraan, cek ulang.
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-denza','denza','Denza','premium','MPV listrik mewah','#9fb8c9',1) on conflict (id) do nothing;
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-xpeng','xpeng','XPENG','premium','Teknologi pintar dari Guangzhou','#8fd0c4',2) on conflict (id) do nothing;
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-zeekr','zeekr','ZEEKR','premium','Performa listrik premium','#c7c2b8',3) on conflict (id) do nothing;
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-byd','byd','BYD','newenergy','Pemimpin pasar EV','#d9534f',1) on conflict (id) do nothing;
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-geely','geely','Geely','newenergy','EV keluarga yang rapi','#5b8fd9',2) on conflict (id) do nothing;
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-jaecoo','jaecoo','JAECOO','newenergy','SUV urban, PHEV & EV','#a7b59a',3) on conflict (id) do nothing;
insert into brands (id,slug,name,logo_key,segment,tagline,accent,sort) values ('b-hyundai-ev','hyundai-ev','Hyundai','hyundai','newenergy','Ioniq & Kona Electric','#4f7fb8',4) on conflict (id) do nothing;
insert into brands (id,slug,name,logo_key,segment,tagline,accent,sort) values ('b-toyota','toyota','Toyota','toyota','ice','Andalan keluarga Indonesia','#d64545',1) on conflict (id) do nothing;
insert into brands (id,slug,name,logo_key,segment,tagline,accent,sort) values ('b-honda','honda','Honda','honda','ice','Gesit dan irit','#c94b4b',2) on conflict (id) do nothing;
insert into brands (id,slug,name,segment,tagline,accent,sort) values ('b-daihatsu','daihatsu','Daihatsu','ice','Sahabat keluarga','#5a7fa6',3) on conflict (id) do nothing;
insert into brands (id,slug,name,logo_key,segment,tagline,accent,sort) values ('b-hyundai','hyundai','Hyundai','hyundai','ice','SUV dan MPV bensin','#4f7fb8',4) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-denza-d9','b-denza','denza-d9','D9','mpv','BEV',950000000,'MPV listrik untuk keluarga yang terbiasa kelas bisnis.','[{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Ungu Anggur","hex":"#4a3550","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#3a2b24"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#3a2b24"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#3a2b24"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Dual motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"374 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"470 Nm"},{"group":"Baterai","label":"Kapasitas","value":"103 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 600 km"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,1) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-xpeng-g6','b-xpeng','xpeng-g6','G6','fastback','BEV',650000000,'SUV coupe dengan bantuan mengemudi yang terasa paling luwes.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Biru Langit","hex":"#8fb3cf","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#24292d"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#24292d"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#24292d"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"286 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"440 Nm"},{"group":"Baterai","label":"Kapasitas","value":"87,5 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 570 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,2) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-xpeng-x9','b-xpeng','xpeng-x9','X9','mpv','BEV',1100000000,'MPV listrik besar dengan setir roda belakang.','[{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2b2724"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2b2724"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2b2724"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Dual motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"503 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"640 Nm"},{"group":"Baterai","label":"Kapasitas","value":"101,5 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 640 km"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,3) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-zeekr-x','b-zeekr','zeekr-x','X','hatch','BEV',740000000,'Crossover ringkas yang galak saat diinjak.','[{"name":"Oranye Senja","hex":"#c8662f","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Hijau Zaitun","hex":"#4c5a43","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#262626"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#262626"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#262626"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Dual motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"428 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"543 Nm"},{"group":"Baterai","label":"Kapasitas","value":"66 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 425 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,4) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-zeekr-7x','b-zeekr','zeekr-7x','7X','suv','BEV',900000000,'SUV menengah dengan kabin tenang dan akselerasi sport.','[{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hijau Zaitun","hex":"#4c5a43","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2c2622"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2c2622"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2c2622"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Dual motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"637 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"710 Nm"},{"group":"Baterai","label":"Kapasitas","value":"100 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 540 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,5) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-zeekr-009','b-zeekr','zeekr-009','009','mpv','BEV',1600000000,'MPV listrik paling mewah di jajaran ZEEKR.','[{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#3b2a20"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#3b2a20"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#3b2a20"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Dual motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"536 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"686 Nm"},{"group":"Baterai","label":"Kapasitas","value":"116 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 700 km"},{"group":"Kabin","label":"Kapasitas","value":"6 penumpang"}]'::jsonb,true,6) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-byd-dolphin','b-byd','byd-dolphin','Dolphin','hatch','BEV',425000000,'Hatchback listrik yang pas buat jalanan kota.','[{"name":"Biru Langit","hex":"#8fb3cf","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Oranye Senja","hex":"#c8662f","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"201 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"310 Nm"},{"group":"Baterai","label":"Kapasitas","value":"60,5 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 490 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,7) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-byd-atto-3','b-byd','byd-atto-3','Atto 3','suv','BEV',515000000,'SUV listrik keluarga yang sudah banyak dipakai di Indonesia.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Biru Laut Dalam","hex":"#1f3b5c","image_url":""},{"name":"Merah Delima","hex":"#9b1d24","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"201 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"310 Nm"},{"group":"Baterai","label":"Kapasitas","value":"60,5 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 480 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,8) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-byd-seal','b-byd','byd-seal','Seal','sedan','BEV',640000000,'Sedan listrik dengan pembawaan sporty.','[{"name":"Biru Laut Dalam","hex":"#1f3b5c","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single / dual motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"308 – 523 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"360 – 670 Nm"},{"group":"Baterai","label":"Kapasitas","value":"82,5 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 580 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,9) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-byd-m6','b-byd','byd-m6','M6','mpv','BEV',420000000,'MPV listrik tujuh kursi dengan harga masuk akal.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Biru Laut Dalam","hex":"#1f3b5c","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"201 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"310 Nm"},{"group":"Baterai","label":"Kapasitas","value":"71,8 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 530 km"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,10) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-geely-ex5','b-geely','geely-ex5','EX5','suv','BEV',475000000,'SUV listrik dengan kabin rapi dan bagasi luas.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Hijau Zaitun","hex":"#4c5a43","image_url":""},{"name":"Biru Langit","hex":"#8fb3cf","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"215 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"320 Nm"},{"group":"Baterai","label":"Kapasitas","value":"60,2 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 410 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,11) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-jaecoo-j7-shs','b-jaecoo','jaecoo-j7-shs','J7 SHS','suv','PHEV',500000000,'PHEV untuk yang mau listrik di kota, bensin di luar kota.','[{"name":"Hijau Zaitun","hex":"#4c5a43","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Pasir Gurun","hex":"#c2ae8f","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Mesin + motor","value":"1.5 turbo + motor"},{"group":"Penggerak","label":"Tenaga gabungan","value":"± 340 hp"},{"group":"Baterai","label":"Kapasitas","value":"18,3 kWh"},{"group":"Baterai","label":"Jarak murni listrik","value":"± 90 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,12) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-jaecoo-j5-ev','b-jaecoo','jaecoo-j5-ev','J5 EV','suv','BEV',300000000,'SUV listrik kompak dengan harga paling ramah dompet.','[{"name":"Pasir Gurun","hex":"#c2ae8f","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"211 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"288 Nm"},{"group":"Baterai","label":"Kapasitas","value":"60,9 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 460 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,13) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-hyundai-ioniq-5','b-hyundai-ev','hyundai-ioniq-5','Ioniq 5','hatch','BEV',750000000,'Ikon desain piksel, dirakit di Cikarang.','[{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hijau Toska","hex":"#2f6f6a","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"217 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"350 Nm"},{"group":"Baterai","label":"Kapasitas","value":"72,6 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 480 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,14) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-hyundai-kona-electric','b-hyundai-ev','hyundai-kona-electric','Kona Electric','suv','BEV',500000000,'SUV listrik kecil yang lincah dan efisien.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Biru Langit","hex":"#8fb3cf","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Hijau Zaitun","hex":"#4c5a43","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Penggerak","label":"Motor","value":"Single motor"},{"group":"Penggerak","label":"Tenaga maks.","value":"201 hp"},{"group":"Penggerak","label":"Torsi maks.","value":"255 Nm"},{"group":"Baterai","label":"Kapasitas","value":"64,8 kWh"},{"group":"Baterai","label":"Jarak tempuh (klaim)","value":"± 600 km"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,15) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-toyota-avanza','b-toyota','toyota-avanza','Avanza','mpv','ICE',245000000,'MPV sejuta umat. Irit, lega, gampang dirawat.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Merah Delima","hex":"#9b1d24","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.5L 4-silinder"},{"group":"Mesin","label":"Tenaga maks.","value":"106 ps"},{"group":"Mesin","label":"Transmisi","value":"CVT / Manual"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,16) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-toyota-innova-zenix','b-toyota','toyota-innova-zenix','Innova Zenix','mpv','HEV',470000000,'Kijang generasi baru, ada versi hybrid yang hemat.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"2.0L hybrid"},{"group":"Mesin","label":"Tenaga maks.","value":"186 ps (gabungan)"},{"group":"Mesin","label":"Transmisi","value":"e-CVT"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin + hybrid"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,17) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-toyota-fortuner','b-toyota','toyota-fortuner','Fortuner','suv','ICE',560000000,'SUV ladder frame yang siap diajak ke mana saja.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"2.8L diesel"},{"group":"Mesin","label":"Tenaga maks.","value":"204 ps"},{"group":"Mesin","label":"Transmisi","value":"Otomatis 6-percepatan"},{"group":"Mesin","label":"Bahan bakar","value":"Diesel"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,18) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-honda-brio','b-honda','honda-brio','Brio','hatch','ICE',175000000,'City car favorit anak muda.','[{"name":"Oranye Senja","hex":"#c8662f","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Merah Delima","hex":"#9b1d24","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.2L i-VTEC"},{"group":"Mesin","label":"Tenaga maks.","value":"90 ps"},{"group":"Mesin","label":"Transmisi","value":"CVT / Manual"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,19) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-honda-hr-v','b-honda','honda-hr-v','HR-V','suv','ICE',400000000,'SUV kompak dengan kabin paling fleksibel di kelasnya.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Merah Delima","hex":"#9b1d24","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.5L i-VTEC / turbo"},{"group":"Mesin","label":"Tenaga maks.","value":"121 – 177 ps"},{"group":"Mesin","label":"Transmisi","value":"CVT"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,20) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-honda-cr-v','b-honda','honda-cr-v','CR-V','suv','HEV',750000000,'SUV medium, kini juga hadir dengan e:HEV.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"2.0L e:HEV"},{"group":"Mesin","label":"Tenaga maks.","value":"207 ps (gabungan)"},{"group":"Mesin","label":"Transmisi","value":"e-CVT"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin + hybrid"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,21) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-daihatsu-sigra','b-daihatsu','daihatsu-sigra','Sigra','mpv','ICE',140000000,'MPV paling terjangkau untuk keluarga besar.','[{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Merah Delima","hex":"#9b1d24","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.0 / 1.2L"},{"group":"Mesin","label":"Tenaga maks.","value":"67 – 88 ps"},{"group":"Mesin","label":"Transmisi","value":"Manual / Otomatis"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,22) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-daihatsu-xenia','b-daihatsu','daihatsu-xenia','Xenia','mpv','ICE',235000000,'Kembaran Avanza dengan pilihan harga lebih ringan.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.3 / 1.5L"},{"group":"Mesin","label":"Tenaga maks.","value":"95 – 106 ps"},{"group":"Mesin","label":"Transmisi","value":"CVT / Manual"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,23) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-daihatsu-rocky','b-daihatsu','daihatsu-rocky','Rocky','suv','ICE',230000000,'SUV kompak dengan ground clearance tinggi.','[{"name":"Merah Delima","hex":"#9b1d24","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""},{"name":"Perak Bulan","hex":"#b9bcc0","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.0 turbo / 1.2L"},{"group":"Mesin","label":"Tenaga maks.","value":"88 – 98 ps"},{"group":"Mesin","label":"Transmisi","value":"CVT / Manual"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,24) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-hyundai-creta','b-hyundai','hyundai-creta','Creta','suv','ICE',300000000,'SUV kompak dengan fitur lengkap untuk harganya.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Biru Laut Dalam","hex":"#1f3b5c","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.5L Smartstream"},{"group":"Mesin","label":"Tenaga maks.","value":"115 ps"},{"group":"Mesin","label":"Transmisi","value":"IVT / Manual"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"5 penumpang"}]'::jsonb,true,25) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-hyundai-stargazer','b-hyundai','hyundai-stargazer','Stargazer','mpv','ICE',260000000,'MPV dengan desain lampu yang beda sendiri.','[{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Abu Titanium","hex":"#6d7178","image_url":""},{"name":"Biru Langit","hex":"#8fb3cf","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.5L Smartstream"},{"group":"Mesin","label":"Tenaga maks.","value":"115 ps"},{"group":"Mesin","label":"Transmisi","value":"IVT / Manual"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,26) on conflict (id) do nothing;
insert into cars (id,brand_id,slug,name,body_type,powertrain,price_from,tagline,colors,interior,specs,published,sort) values ('c-hyundai-santa-fe','b-hyundai','hyundai-santa-fe','Santa Fe','suv','HEV',750000000,'SUV besar yang kotak dan gagah, ada versi hybrid.','[{"name":"Hijau Zaitun","hex":"#4c5a43","image_url":""},{"name":"Putih Mutiara","hex":"#ecebe6","image_url":""},{"name":"Hitam Obsidian","hex":"#17181b","image_url":""}]'::jsonb,'[{"title":"Kabin depan","desc":"Dasbor bersih dengan layar sentuh besar di tengah. Material lembut di area yang sering disentuh.","tone":"#2a2522"},{"title":"Baris kedua","desc":"Ruang kaki lega, ada port USB-C dan ventilasi AC sendiri untuk penumpang belakang.","tone":"#2a2522"},{"title":"Bagasi","desc":"Kapasitas cukup untuk koper besar dan belanjaan mingguan. Jok belakang bisa dilipat.","tone":"#2a2522"}]'::jsonb,'[{"group":"Mesin","label":"Mesin","value":"1.6 turbo hybrid / 2.5L"},{"group":"Mesin","label":"Tenaga maks.","value":"235 ps (hybrid)"},{"group":"Mesin","label":"Transmisi","value":"Otomatis 6/8-percepatan"},{"group":"Mesin","label":"Bahan bakar","value":"Bensin + hybrid"},{"group":"Kabin","label":"Kapasitas","value":"7 penumpang"}]'::jsonb,true,27) on conflict (id) do nothing;
insert into consultants (id,brand_id,name,whatsapp,area) values ('s-1','b-byd','Rina Wulandari','6281200000001','Jakarta Selatan') on conflict (id) do nothing;
insert into consultants (id,brand_id,name,whatsapp,area) values ('s-2','b-toyota','Andi Pratama','6281200000002','Tangerang') on conflict (id) do nothing;
insert into consultants (id,brand_id,name,whatsapp,area) values ('s-3','b-xpeng','Maya Lestari','6281200000003','Jakarta Pusat') on conflict (id) do nothing;
insert into contacts (id,name,role,whatsapp,phone,email,cta_label,in_menu,in_cta,active,sort) values ('k-1','Tim Paviliun','Layanan pelanggan','6281200000000','021-0000000','halo@contoh.id','Tanya via WhatsApp',true,true,true,1) on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-1','mobil-listrik-phev-hybrid-atau-bensin','Mobil Listrik, PHEV, Hybrid, atau Bensin? Cara Memilih yang Cocok dengan Rutinitasmu','kalau tiap hari kamu menyetir di dalam kota dan bisa mengecas di rumah, mobil listrik murni (BEV) paling hemat. Kalau sering ke luar kota tapi ingin irit, PHEV atau hybrid lebih aman. Kalau anggaran terbatas dan butuh mo','','Panduan',array['byd','geely','xpeng','zeekr','denza','jaecoo','hyundai','toyota','honda','daihatsu']::text[],array['EV','PHEV','ICE']::text[],array['mobil listrik vs hybrid vs bensin','apa itu mobil phev','phev vs hev bedanya apa','mobil listrik vs mobil bensin','apakah mobil listrik cocok untuk mudik']::text[],'Mobil Listrik, PHEV, Hybrid atau Bensin: Mana yang Cocok?','Bedanya BEV, PHEV, hybrid, dan mobil bensin dijelaskan dengan contoh nyata dari BYD, Jaecoo, Toyota, Honda, sampai Daihatsu. Pilih sesuai jarak tempuh harianmu.','draft','2026-12-07T01:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Apa bedanya mobil PHEV dan hybrid biasa?","a":"PHEV punya baterai lebih besar yang bisa dicas dari colokan, jadi bisa jalan murni listrik untuk jarak pendek. Hybrid biasa (HEV) tidak bisa dicas dari luar; baterainya diisi oleh mesin dan pengereman, dan motor listriknya hanya membantu mesin bensin."},{"q":"Apakah mobil listrik cocok untuk mudik?","a":"Bisa, asal rutenya punya SPKLU fast charging dan kamu mau merencanakan titik berhenti. Untuk rute jauh yang jarang SPKLU, PHEV atau hybrid lebih santai karena tetap bisa isi bensin di mana saja."},{"q":"Mobil jenis apa yang paling hemat untuk dipakai di kota?","a":"Mobil listrik murni, kalau kamu bisa mengecas di rumah. Biaya per kilometernya paling rendah. Kalau tidak punya tempat cas, hybrid biasanya pilihan paling hemat berikutnya."}]'::jsonb,'# Mobil Listrik, PHEV, Hybrid, atau Bensin? Cara Memilih yang Cocok dengan Rutinitasmu

**Jawaban singkatnya:** kalau tiap hari kamu menyetir di dalam kota dan bisa mengecas di rumah, mobil listrik murni (BEV) paling hemat. Kalau sering ke luar kota tapi ingin irit, PHEV atau hybrid lebih aman. Kalau anggaran terbatas dan butuh mobil yang gampang diservis di mana saja, mobil bensin (ICE) masih masuk akal.

Sisanya tinggal soal detail. Mari kita bedah satu per satu.

## Empat jenis penggerak, dijelaskan tanpa istilah ribet

**1. BEV (Battery Electric Vehicle), mobil listrik murni.**
Tidak ada mesin bensin sama sekali. Energi datang dari baterai yang dicas lewat colokan di rumah atau SPKLU. Contohnya BYD Atto 1, Geely EX2, XPENG G6, Zeekr 7X, Hyundai Ioniq 5, dan Toyota bZ4X.

**2. PHEV (Plug-in Hybrid), hybrid yang bisa dicolok.**
Punya mesin bensin dan baterai yang cukup besar untuk jalan murni listrik dalam jarak tertentu. Kalau baterai habis, mesin bensin mengambil alih. Jaecoo J7 SHS adalah salah satu PHEV yang paling sering dibicarakan di Indonesia tahun ini.

**3. HEV (Hybrid biasa).**
Baterainya kecil dan tidak bisa dicas dari luar. Motor listrik membantu mesin saat mobil berjalan pelan atau berakselerasi, jadi konsumsi bensin turun. Toyota dan Honda paling lama bermain di sini, misalnya Kijang Innova Zenix Hybrid dan Honda CR-V e:HEV.

**4. ICE (Internal Combustion Engine), mobil bensin konvensional.**
Masih jadi mayoritas di jalan. Daihatsu Xenia, Toyota Avanza, Honda Brio, dan Hyundai Stargazer adalah contoh yang sangat akrab buat keluarga Indonesia.

## Mulai dari pertanyaan ini: berapa kilometer kamu menyetir per hari?

Banyak orang memilih mobil dari tampilan dulu, baru memikirkan pemakaian. Urutannya sebaiknya dibalik.

- **Di bawah 60 km per hari, hampir selalu di kota.** BEV sangat cocok. Dicas semalam di rumah, pagi sudah penuh lagi. Kamu hampir tidak perlu mampir ke SPKLU.
- **60 sampai 150 km per hari, kadang ke luar kota.** BEV dengan jarak tempuh 400 km ke atas masih nyaman. PHEV juga ideal karena perjalanan harian bisa memakai listrik, akhir pekan tetap bebas pakai bensin.
- **Sering perjalanan jauh lintas provinsi.** Hybrid atau PHEV lebih santai. Mobil listrik tetap bisa, tapi kamu perlu rencana cas di jalan.
- **Pemakaian jarang, mobil lebih sering parkir.** Mobil bensin yang harganya lebih rendah sering kali paling rasional, karena penghematan bahan bakar BEV butuh waktu untuk "balik modal".

## Punya tempat cas di rumah atau tidak?

Ini penentu kedua yang sering terlupa. Mengecas di rumah jauh lebih murah dan praktis dibanding bergantung pada SPKLU. Kalau kamu tinggal di apartemen tanpa fasilitas cas, atau rumah dengan daya listrik kecil yang tidak bisa dinaikkan, PHEV dan hybrid jadi pilihan yang lebih realistis.

Hitungan biaya cas di rumah dibanding isi bensin kami bahas lengkap di artikel [biaya cas mobil listrik vs bensin](/artikel/biaya-cas-mobil-listrik-vs-bensin).

## Kelebihan dan kekurangan tiap jenis

| Jenis | Paling unggul di | Yang perlu dipertimbangkan |
|---|---|---|
| BEV | Biaya energi per km paling rendah, senyap, tarikan instan, perawatan berkala sederhana | Harga beli lebih tinggi di kelasnya, perlu perencanaan cas untuk perjalanan jauh, nilai jual kembali masih sulit ditebak |
| PHEV | Fleksibel: listrik untuk harian, bensin untuk jarak jauh | Membawa dua sistem penggerak sekaligus, hemat hanya kalau rajin dicas |
| HEV | Irit tanpa perlu mengubah kebiasaan, jaringan bengkel luas | Penghematan tidak sebesar BEV, harga lebih tinggi dari versi bensin |
| ICE | Harga beli paling terjangkau, suku cadang dan bengkel ada di mana-mana | Biaya bahan bakar paling besar, emisi paling tinggi |

## Brand mana main di segmen apa?

Di showroom kami, pembagiannya kira-kira seperti ini:

- **Premium listrik:** Denza (di beberapa pemberitaan kini disebut Danza), XPENG, dan Zeekr. Fokusnya kenyamanan, teknologi, dan MPV atau SUV besar.
- **Listrik dan PHEV arus utama:** BYD, Geely, Jaecoo, dan Hyundai lini Ioniq. Pilihannya paling banyak, dari city car sampai SUV keluarga.
- **Bensin dan hybrid:** Toyota, Honda, Daihatsu, dan Hyundai. Masih jadi tulang punggung pasar. Data Gaikindo Agustus 2026 menunjukkan Toyota dan Daihatsu tetap memimpin penjualan ritel, dengan BYD di urutan ketiga ([CNN Indonesia](https://cnnindonesia.com/otomotif/20260909101014-579-1401802/10-merek-mobil-terlaris-agustus-2026)).

## Jadi, harus pilih yang mana?

Coba jawab tiga hal ini dengan jujur:

1. Berapa kilometer rata-rata kamu menyetir per hari?
2. Bisa mengecas di rumah atau kantor?
3. Seberapa sering kamu ke luar kota dalam sebulan?

Kalau jawabanmu "dekat, bisa, jarang", ambil BEV. Kalau "sedang, bisa, cukup sering", lirik PHEV. Kalau "jauh, tidak bisa, sering", hybrid atau bensin masih juara.

Masih bingung? Buka [showroom premium](/showroom/premium) atau [showroom ICE](/showroom/ice), pilih modelnya, lalu isi formulir. Sales consultant dari brand terkait akan menghubungimu untuk jadwal test drive. Merasakan sendiri di jalan tetap cara terbaik untuk memutuskan.

## Pertanyaan yang sering ditanyakan

**Apa bedanya mobil PHEV dan hybrid biasa?**
PHEV punya baterai lebih besar yang bisa dicas dari colokan, jadi bisa jalan murni listrik untuk jarak pendek. Hybrid biasa tidak bisa dicas dari luar; baterainya diisi oleh mesin dan pengereman.

**Apakah mobil listrik cocok untuk mudik?**
Bisa, asal rutenya punya SPKLU fast charging dan kamu mau merencanakan titik berhenti. Untuk rute yang jarang SPKLU, PHEV atau hybrid lebih santai.

**Mobil jenis apa yang paling hemat untuk dipakai di kota?**
Mobil listrik murni, kalau kamu bisa mengecas di rumah. Kalau tidak, hybrid biasanya pilihan paling hemat berikutnya.') on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-2','harga-mobil-listrik-indonesia','Harga Mobil Listrik di Indonesia Akhir 2026: dari Rp199 Juta sampai Rp1,6 Miliar','dari delapan brand yang ada di showroom kami, mobil listrik termurah adalah BYD Atto 1 mulai sekitar Rp199 juta, dan yang termahal adalah Zeekr 009 di kisaran Rp1,6 miliar. Di antara keduanya, ada pilihan untuk hampir se','','Harga',array['byd','geely','jaecoo','xpeng','zeekr','denza','hyundai','toyota']::text[],array['EV']::text[],array['harga mobil listrik 2026','harga mobil listrik termurah','daftar harga mobil listrik desember 2026','apakah insentif mobil listrik 2026 masih ada','harga byd atto 1']::text[],'Harga Mobil Listrik Indonesia Akhir 2026, Semua Brand','Daftar harga mobil listrik BYD, Geely, Jaecoo, XPENG, Zeekr, Denza, Hyundai, dan Toyota di Indonesia, plus dampak berakhirnya insentif EV di 2026.','draft','2026-12-07T13:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Berapa harga mobil listrik termurah di Indonesia saat ini?","a":"Dari brand yang kami bahas, BYD Atto 1 tipe Standard paling murah, sekitar Rp199 juta (data Oktober 2026). Geely EX2 mulai sekitar Rp239,9 juta dan Jaecoo J5 EV mulai sekitar Rp279,9 juta."},{"q":"Apakah insentif mobil listrik masih ada di 2026?","a":"Insentif impor CBU dan PPN DTP 10% untuk mobil listrik rakitan lokal berakhir 31 Desember 2025 dan tidak diperpanjang. Tarif PPnBM 0% untuk mobil listrik yang memenuhi syarat masih berlaku. Cek kebijakan terbaru karena pemerintah sempat membahas skema baru."},{"q":"Kenapa harga mobil listrik naik di 2026?","a":"Salah satu penyebab utamanya adalah berakhirnya insentif pajak di akhir 2025. Beberapa model naik antara beberapa juta hingga puluhan juta rupiah di awal 2026."}]'::jsonb,'# Harga Mobil Listrik di Indonesia Akhir 2026: dari Rp199 Juta sampai Rp1,6 Miliar

**Ringkasnya:** dari delapan brand yang ada di showroom kami, mobil listrik termurah adalah BYD Atto 1 mulai sekitar Rp199 juta, dan yang termahal adalah Zeekr 009 di kisaran Rp1,6 miliar. Di antara keduanya, ada pilihan untuk hampir semua anggaran.

> **Harga per Oktober 2026**, dikutip dari daftar [CNN Indonesia](https://www.cnnindonesia.com/otomotif/20261005101849-603-1411636/daftar-harga-terbaru-mobil-listrik-di-indonesia-per-oktober-2026). Harga bisa berbeda per kota dan per dealer, dan bisa berubah sewaktu-waktu. Untuk harga OTR di kotamu, isi formulir di halaman model dan sales consultant akan mengirim penawaran resmi.

## Kenapa banyak harga berubah tahun ini?

Insentif pajak untuk mobil listrik impor utuh (CBU) dan potongan PPN 10% untuk mobil listrik rakitan lokal berakhir pada 31 Desember 2025, dan pemerintah tidak memperpanjangnya ([CNN Indonesia, Februari 2026](https://www.cnnindonesia.com/otomotif/20260202194248-603-1323809/insentif-disetop-mobil-listrik-impor-cbu-dan-ckd-kena-akibatnya)). Akibatnya beberapa model langsung naik harga di awal tahun. Contohnya, BYD Atto 1 naik sekitar Rp4 juta.

Yang masih berlaku: tarif PPnBM 0% untuk mobil listrik yang memenuhi syarat tingkat komponen dalam negeri ([kumparanOTO](https://kumparan.com/kumparanoto/ini-insentif-mobil-listrik-yang-berlaku-di-2026-dan-syaratnya-26ScRLRXOOe)). Jadi mobil listrik yang dirakit lokal umumnya masih punya keunggulan harga dibanding yang diimpor utuh.

## Di bawah Rp300 juta: mobil listrik pertama

| Model | Tipe | Harga |
|---|---|---|
| BYD Atto 1 | Standard | Rp199 juta |
| BYD Atto 1 | Dynamic | Rp210 juta |
| BYD Atto 1 | Premium | Rp245 juta |
| Geely EX2 | Pro | Rp239,9 juta |
| Geely EX2 | Max | Rp269,9 juta |
| Jaecoo J5 EV | Standard | Rp279,9 juta |

Segmen ini paling ramai. Ketiganya kami bandingkan lebih detail di [BYD Atto 1 vs Geely EX2 vs Jaecoo J5](/artikel/byd-atto-1-vs-geely-ex2-vs-jaecoo-j5).

## Rp300 juta sampai Rp500 juta: SUV dan MPV keluarga

| Model | Tipe | Harga |
|---|---|---|
| Jaecoo J5 EV | Premium | Rp324,9 juta |
| BYD Dolphin | Dynamic / Premium | Rp369 juta / Rp429 juta |
| BYD M6 | Standard | Rp395 juta |
| BYD M6 | Superior 7-seater / Captain Seat | Rp435 juta / Rp445 juta |
| BYD Atto 3 | Advanced Plus | Rp415 juta |
| Geely EX5 | Pro / Max | Rp475 juta / Rp515 juta |

BYD M6 menarik buat keluarga yang butuh tujuh kursi tapi ingin beralih ke listrik. Geely EX5 menawarkan SUV dengan kabin lega di kelas yang sedikit lebih tinggi.

## Rp500 juta sampai Rp1 miliar: mulai masuk wilayah premium

| Model | Tipe | Harga |
|---|---|---|
| Hyundai Kona Electric | Style SR sampai N Line | Rp565,25 juta sampai Rp689,55 juta |
| XPENG G6 | Pro Long Range / Pro AWD | Rp679 juta / Rp769 juta |
| Toyota Urban Cruiser | Mono Tone / Two Tone | Rp759 juta / Rp763 juta |
| Hyundai Ioniq 5 | Prime SR sampai Signature LR | Rp809 juta sampai Rp925,6 juta |
| BYD Seal | Premium Extended Range | Rp869 juta |
| BYD Sealion 7 | Extended 5 seater | Rp879 juta |
| Toyota bZ4X | Touring | Rp889 juta |
| Denza/Danza D9 | - | Rp950 juta |

Di kelas ini, pembeli biasanya membandingkan teknologi bantuan mengemudi, kualitas kabin, dan jaringan servis, bukan hanya harga.

## Di atas Rp1 miliar: flagship

| Model | Tipe | Harga |
|---|---|---|
| Toyota Hilux BEV | Double Cabin 4x4 | Rp1,019 miliar |
| Zeekr 7X | - | di bawah Rp1,1 miliar |
| XPENG X9 | Standard sampai LR Pro Plus | Rp1,14 miliar sampai Rp1,259 miliar |
| Hyundai Ioniq 6 | Signature | Rp1,237 miliar |
| Hyundai Ioniq 5 N | - | Rp1,5 miliar |
| Hyundai Ioniq 9 | - | Rp1,547 miliar |
| Zeekr 009 | - | di bawah Rp1,6 miliar |

Tiga MPV listrik premium (XPENG X9, Zeekr 009, dan Denza D9) kami adu di artikel [XPENG X9 vs Zeekr 009 vs Denza D9](/artikel/xpeng-x9-vs-zeekr-009-vs-denza-d9).

## Tips sebelum memutuskan

1. **Tanya harga OTR, bukan harga on the road "mulai dari".** Biaya balik nama dan pajak daerah berbeda per provinsi.
2. **Tanyakan apa saja yang termasuk.** Wall charger, garansi baterai, dan paket servis gratis bisa bernilai jutaan rupiah.
3. **Bandingkan biaya pakai, bukan cuma harga beli.** Selisih harga dengan mobil bensin sering tertutup oleh hematnya biaya energi. Hitungannya ada di [artikel biaya cas vs bensin](/artikel/biaya-cas-mobil-listrik-vs-bensin).

Daftar ini kami perbarui setiap bulan di halaman yang sama, jadi simpan saja tautannya.

## Pertanyaan yang sering ditanyakan

**Berapa harga mobil listrik termurah di Indonesia saat ini?**
Dari brand yang kami bahas, BYD Atto 1 Standard paling murah, sekitar Rp199 juta (data Oktober 2026).

**Apakah insentif mobil listrik masih ada di 2026?**
Insentif CBU dan PPN DTP 10% berakhir 31 Desember 2025. Tarif PPnBM 0% untuk mobil listrik yang memenuhi syarat masih berlaku.

**Kenapa harga mobil listrik naik di 2026?**
Salah satu penyebab utamanya adalah berakhirnya insentif pajak di akhir 2025.') on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-3','byd-atto-1-vs-geely-ex2-vs-jaecoo-j5','BYD Atto 1 vs Geely EX2 vs Jaecoo J5 EV: Mobil Listrik Rp200-300 Jutaan, Pilih yang Mana?','pilih **BYD Atto 1** kalau prioritasmu harga paling rendah dan pemakaian murni dalam kota. Pilih **Geely EX2** kalau ingin kabin sedikit lebih lega dengan harga yang masih di bawah Rp270 juta. Pilih **Jaecoo J5 EV** kala','','Perbandingan',array['byd','geely','jaecoo']::text[],array['EV']::text[],array['byd atto 1 vs geely ex2','jaecoo j5 vs byd atto 1','geely ex2 vs jaecoo j5','mobil listrik 200 jutaan','harga geely ex2','harga jaecoo j5 ev']::text[],'BYD Atto 1 vs Geely EX2 vs Jaecoo J5 EV: Mana Paling Pas?','Perbandingan jujur tiga mobil listrik terjangkau: harga, ukuran, kepraktisan, dan siapa yang paling cocok untuk tiap model. BYD Atto 1, Geely EX2, Jaecoo J5 EV.','draft','2026-12-08T01:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Mana yang lebih murah, BYD Atto 1 atau Geely EX2?","a":"BYD Atto 1 lebih murah. Tipe termurahnya sekitar Rp199 juta, sedangkan Geely EX2 mulai sekitar Rp239,9 juta (data Oktober 2026)."},{"q":"Mobil listrik Rp300 jutaan yang bentuknya SUV apa?","a":"Jaecoo J5 EV, mulai sekitar Rp279,9 juta untuk tipe Standard dan Rp324,9 juta untuk Premium. Posturnya SUV kompak, lebih tinggi dibanding BYD Atto 1 dan Geely EX2."},{"q":"Mobil listrik murah mana yang cocok untuk keluarga kecil?","a":"Untuk pasangan atau keluarga dengan satu anak yang lebih banyak di kota, BYD Atto 1 atau Geely EX2 sudah cukup. Kalau sering membawa banyak barang atau melewati jalan rusak, Jaecoo J5 EV lebih nyaman karena posturnya SUV."}]'::jsonb,'# BYD Atto 1 vs Geely EX2 vs Jaecoo J5 EV: Mobil Listrik Rp200-300 Jutaan, Pilih yang Mana?

**Jawaban cepatnya:** pilih **BYD Atto 1** kalau prioritasmu harga paling rendah dan pemakaian murni dalam kota. Pilih **Geely EX2** kalau ingin kabin sedikit lebih lega dengan harga yang masih di bawah Rp270 juta. Pilih **Jaecoo J5 EV** kalau kamu butuh postur SUV dan siap menambah anggaran.

Ketiganya sedang jadi pembicaraan karena menurunkan "tiket masuk" mobil listrik jauh di bawah Rp300 juta. Tapi karakter ketiganya cukup berbeda.

## Harga dulu, karena ini yang paling sering ditanya

| Model | Tipe | Harga (Okt 2026) |
|---|---|---|
| BYD Atto 1 | Standard / Dynamic / Premium | Rp199 juta / Rp210 juta / Rp245 juta |
| Geely EX2 | Pro / Max | Rp239,9 juta / Rp269,9 juta |
| Jaecoo J5 EV | Standard / Premium | Rp279,9 juta / Rp324,9 juta |

Sumber: [CNN Indonesia](https://www.cnnindonesia.com/otomotif/20261005101849-603-1411636/daftar-harga-terbaru-mobil-listrik-di-indonesia-per-oktober-2026). Harga OTR di kotamu bisa berbeda.

Selisih antara Atto 1 termurah dan J5 EV termahal sekitar Rp125 juta. Itu bukan angka kecil, jadi penting tahu apa yang kamu dapat dari selisih tersebut.

## BYD Atto 1: hatchback kota yang paling ringkas

Atto 1 adalah mobil paling kecil di antara ketiganya. Justru itu kekuatannya. Gampang diparkir di ruko, gesit di gang perumahan, dan pas untuk rutinitas rumah ke kantor.

**Cocok untuk:** pekerja kantoran, pasangan muda, atau keluarga yang butuh mobil kedua untuk antar-jemput.

**Yang perlu diperhatikan:** bagasinya paling terbatas, dan untuk perjalanan luar kota rutin, pilih tipe dengan baterai lebih besar (Premium). BYD juga punya keunggulan jaringan dealer yang tumbuh cepat. Per Agustus 2026, BYD sudah di urutan ketiga penjualan ritel nasional ([CNN Indonesia](https://cnnindonesia.com/otomotif/20260909101014-579-1401802/10-merek-mobil-terlaris-agustus-2026)), jadi suku cadang dan bengkel resmi makin mudah dicari.

## Geely EX2: jalan tengah yang masuk akal

EX2 sedikit lebih besar dari Atto 1 dan terasa lebih "dewasa" dari dalam. Bedanya dengan Atto 1 tidak dramatis, tapi buat yang sering membawa penumpang di belakang, ruang ekstra itu terasa.

**Cocok untuk:** keluarga kecil yang ingin satu mobil listrik sebagai mobil utama di kota.

**Yang perlu diperhatikan:** jaringan dealer Geely belum sebesar BYD. Sebelum membeli, cek jarak dealer dan bengkel resmi terdekat dari rumahmu. Kabar baiknya, Geely termasuk merek yang penjualannya naik pesat, sempat masuk 10 besar wholesales pada Juli 2026 ([detikOto](https://oto.detik.com/mobil/d-8614992/merek-china-makin-gahar-salip-merek-jepang-di-daftar-mobil-terlaris-juli-2026)).

## Jaecoo J5 EV: postur SUV dengan harga yang masih bisa dikejar

J5 EV adalah satu-satunya SUV di perbandingan ini. Ground clearance lebih tinggi, posisi duduk lebih tinggi, dan tampilan lebih gagah. Buat yang tinggal di daerah rawan genangan atau sering lewat jalan rusak, ini nilai tambah yang nyata.

**Cocok untuk:** keluarga yang butuh SUV dan ingin beralih ke listrik tanpa menyentuh harga Rp400 jutaan.

**Yang perlu diperhatikan:** harga tipe Premium sudah melewati Rp320 juta, mendekati wilayah BYD Dolphin dan BYD M6. Bandingkan dulu dengan keduanya di [daftar harga mobil listrik](/artikel/harga-mobil-listrik-indonesia).

## Tabel ringkas: siapa menang di mana

| Aspek | BYD Atto 1 | Geely EX2 | Jaecoo J5 EV |
|---|---|---|---|
| Harga masuk | Paling murah | Menengah | Paling mahal |
| Kemudahan parkir di kota | Terbaik | Baik | Cukup |
| Ruang kabin dan bagasi | Paling terbatas | Lebih lega | Paling lega |
| Jalan rusak dan genangan | Kurang ideal | Kurang ideal | Paling siap |
| Jaringan dealer (per 2026) | Paling luas | Masih berkembang | Berkembang cepat |

Spesifikasi baterai, jarak tempuh, dan tenaga tiap tipe bisa kamu lihat langsung di halaman model masing-masing: [BYD](/brand/byd), [Geely](/brand/geely), dan [Jaecoo](/brand/jaecoo).

## Saran kami

Jangan memutuskan dari tabel saja. Ketiganya punya karakter setir dan suspensi yang berbeda, dan itu hanya terasa saat test drive. Jadwalkan test drive dua model teratasmu di hari yang sama, lewati rute yang biasa kamu lalui, dan perhatikan seberapa nyaman kamu di kursi pengemudi setelah 20 menit.

Satu hal lagi: hitung biaya cas di rumah dulu. Dengan pemakaian harian yang wajar, ketiga mobil ini bisa memangkas biaya energi bulanan secara signifikan dibanding mobil bensin. Rinciannya di [biaya cas mobil listrik vs bensin](/artikel/biaya-cas-mobil-listrik-vs-bensin).

## Pertanyaan yang sering ditanyakan

**Mana yang lebih murah, BYD Atto 1 atau Geely EX2?**
BYD Atto 1. Tipe termurahnya sekitar Rp199 juta, sedangkan Geely EX2 mulai sekitar Rp239,9 juta.

**Mobil listrik Rp300 jutaan yang bentuknya SUV apa?**
Jaecoo J5 EV, mulai sekitar Rp279,9 juta untuk Standard dan Rp324,9 juta untuk Premium.

**Mobil listrik murah mana yang cocok untuk keluarga kecil?**
Untuk pemakaian kota, BYD Atto 1 atau Geely EX2 sudah cukup. Kalau sering membawa banyak barang atau melewati jalan rusak, Jaecoo J5 EV lebih nyaman.') on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-4','xpeng-x9-vs-zeekr-009-vs-denza-d9','XPENG X9 vs Zeekr 009 vs Denza D9: Adu MPV Listrik Premium di Indonesia','**Denza D9** paling masuk akal kalau kamu ingin MPV listrik mewah dengan harga di bawah Rp1 miliar. **XPENG X9** unggul di teknologi dan kesan "mobil masa depan". **Zeekr 009** adalah pilihan paling mewah dan paling maha','','Perbandingan',array['xpeng','zeekr','denza']::text[],array['EV']::text[],array['xpeng x9 vs denza d9','zeekr 009 vs xpeng x9','harga xpeng x9 indonesia','harga zeekr 009 indonesia','harga denza d9','danza d9','mpv listrik premium']::text[],'XPENG X9 vs Zeekr 009 vs Denza D9: MPV Listrik Premium','Tiga MPV listrik premium dengan harga Rp950 juta sampai Rp1,6 miliar. Mana yang paling pas untuk keluarga, eksekutif, atau pengganti Alphard? Ini perbandingannya.','draft','2026-12-08T13:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Mana MPV listrik premium paling murah di Indonesia?","a":"Dari tiga model ini, Denza (Danza) D9 paling terjangkau di sekitar Rp950 juta. XPENG X9 mulai sekitar Rp1,14 miliar, dan Zeekr 009 di kisaran di bawah Rp1,6 miliar (data Oktober 2026)."},{"q":"Apakah Denza sama dengan BYD?","a":"Denza adalah merek premium di bawah grup BYD. Di Indonesia, beberapa pemberitaan tahun 2026 menyebut namanya berganti menjadi Danza."},{"q":"MPV listrik apa yang bisa jadi alternatif Toyota Alphard?","a":"XPENG X9, Zeekr 009, dan Denza D9 adalah tiga alternatif listrik yang paling sering dibandingkan dengan Alphard karena sama-sama MPV besar dengan kursi baris kedua yang mewah."}]'::jsonb,'# XPENG X9 vs Zeekr 009 vs Denza D9: Adu MPV Listrik Premium di Indonesia

**Ringkasnya:** **Denza D9** paling masuk akal kalau kamu ingin MPV listrik mewah dengan harga di bawah Rp1 miliar. **XPENG X9** unggul di teknologi dan kesan "mobil masa depan". **Zeekr 009** adalah pilihan paling mewah dan paling mahal, cocok untuk yang ingin kabin seperti ruang tunggu bandara.

Beberapa tahun lalu, MPV mewah di Indonesia nyaris identik dengan satu nama: Alphard. Sekarang ada tiga MPV listrik asal Tiongkok yang serius menawarkan alternatif.

## Harga per Oktober 2026

| Model | Tipe | Harga |
|---|---|---|
| Denza/Danza D9 | - | Rp950 juta |
| XPENG X9 | Standard | Rp1,14 miliar |
| XPENG X9 | LR Pro | Rp1,219 miliar |
| XPENG X9 | LR Pro Plus | Rp1,259 miliar |
| Zeekr 009 | - | di bawah Rp1,6 miliar |

Sumber: [CNN Indonesia](https://www.cnnindonesia.com/otomotif/20261005101849-603-1411636/daftar-harga-terbaru-mobil-listrik-di-indonesia-per-oktober-2026). Untuk Zeekr, sumber hanya menyebut batas atas, jadi minta angka pastinya ke dealer.

Perlu dicatat, harga XPENG sempat naik cukup besar di pertengahan 2026, salah satunya terkait berakhirnya insentif mobil listrik impor. Penjelasan soal insentif ada di [artikel harga mobil listrik](/artikel/harga-mobil-listrik-indonesia).

## Denza D9: mewah, tapi tetap rasional

Denza adalah merek premium dari grup BYD. Di beberapa pemberitaan 2026, namanya di Indonesia disebut sebagai **Danza**. Apa pun namanya, D9 adalah yang paling "membumi" di antara ketiganya, baik dari harga maupun citra.

**Kekuatannya:** harga di bawah Rp1 miliar, dan berada di bawah payung BYD yang jaringannya sudah luas. Buat pembeli yang khawatir soal purnajual, ini pertimbangan penting.

**Cocok untuk:** keluarga besar yang ingin naik kelas dari MPV menengah, atau pengusaha yang butuh mobil antar-jemput tamu yang nyaman.

## XPENG X9: untuk yang suka teknologi

XPENG dikenal sebagai merek yang sangat fokus pada perangkat lunak dan fitur bantuan mengemudi. X9 membawa citra itu ke MPV besar. Dari layar, antarmuka, sampai cara mobil "berkomunikasi" dengan pengemudi, X9 terasa paling modern di antara ketiganya.

**Kekuatannya:** pengalaman berkendara yang terasa canggih, dan untuk ukuran MPV sebesar itu, X9 dirancang agar tetap lincah dipakai di kota.

**Cocok untuk:** pemilik yang ikut menyetir sendiri, bukan hanya duduk di belakang, dan menikmati fitur teknologi terbaru.

## Zeekr 009: kelas eksekutif

Zeekr berada di bawah grup Geely dan memosisikan diri sebagai merek premium. 009 adalah MPV yang dibuat dengan fokus utama pada penumpang baris kedua. Desain depannya juga paling mencolok di antara ketiganya.

**Kekuatannya:** kemewahan kabin dan kesan eksklusif. Ini mobil yang dibeli untuk dinaiki, bukan hanya dikendarai.

**Cocok untuk:** eksekutif dengan sopir, atau keluarga yang memprioritaskan kenyamanan penumpang di atas segalanya.

## Tabel perbandingan cepat

| Aspek | Denza D9 | XPENG X9 | Zeekr 009 |
|---|---|---|---|
| Harga | Paling terjangkau | Menengah | Paling mahal |
| Fokus utama | Keseimbangan mewah dan rasional | Teknologi dan pengalaman menyetir | Kenyamanan penumpang |
| Grup induk | BYD | XPENG (independen) | Geely |
| Paling cocok | Keluarga besar | Owner-driver | Chauffeur-driven |

## Yang perlu kamu tanyakan ke sales sebelum memutuskan

1. **Garansi baterai:** berapa tahun dan berapa kilometer?
2. **Lokasi bengkel resmi** terdekat yang bisa menangani mobil listrik premium.
3. **Fasilitas home charger:** apakah termasuk dalam harga dan apakah biaya pemasangannya ditanggung?
4. **Konfigurasi kursi:** tipe mana yang punya kursi captain seat di baris kedua, dan berapa total kursinya?
5. **Harga OTR pasti** di kotamu, terutama untuk Zeekr 009.

Semua jawaban itu bisa kamu minta lewat formulir di [showroom premium](/showroom/premium). Pilih modelnya, isi data, dan sales consultant resmi dari brand terkait akan menghubungimu.

## Pertanyaan yang sering ditanyakan

**Mana MPV listrik premium paling murah di Indonesia?**
Dari tiga model ini, Denza (Danza) D9 paling terjangkau di sekitar Rp950 juta.

**Apakah Denza sama dengan BYD?**
Denza adalah merek premium di bawah grup BYD. Di Indonesia, beberapa pemberitaan 2026 menyebut namanya berganti menjadi Danza.

**MPV listrik apa yang bisa jadi alternatif Toyota Alphard?**
XPENG X9, Zeekr 009, dan Denza D9 adalah tiga alternatif listrik yang paling sering dibandingkan dengan Alphard.') on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-5','mobil-bensin-hybrid-masih-layak-2026','Mobil Bensin dan Hybrid Masih Layak Dibeli di 2026? Ini Kata Data Penjualan Toyota, Daihatsu, dan Honda','Mobil listrik makin ramai, tapi Toyota dan Daihatsu masih memimpin penjualan. Kapan mobil bensin atau hybrid jadi pilihan paling masuk akal? Simak panduannya.','','Panduan',array['toyota','daihatsu','honda']::text[],array['ICE','HEV']::text[],array['mobil bensin masih layak dibeli 2026','mobil hybrid termurah 2026','mobil keluarga 7 seater terbaik 2026','toyota avanza vs daihatsu xenia','honda hr-v hybrid','merek mobil terlaris 2026']::text[],'Mobil Bensin dan Hybrid Masih Layak Dibeli di 2026?','Mobil listrik makin ramai, tapi Toyota dan Daihatsu masih memimpin penjualan. Kapan mobil bensin atau hybrid jadi pilihan paling masuk akal? Simak panduannya.','draft','2026-12-09T01:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Apakah mobil bensin masih layak dibeli di 2026?","a":"Masih, terutama kalau anggaranmu terbatas, kamu tidak punya tempat cas di rumah, atau sering bepergian ke daerah yang belum banyak SPKLU. Toyota dan Daihatsu juga masih memimpin penjualan nasional sepanjang 2026."},{"q":"Merek mobil apa yang paling laris di Indonesia tahun 2026?","a":"Toyota. Pada Agustus 2026, penjualan ritel Toyota 21.938 unit, disusul Daihatsu 12.100 unit dan BYD 6.861 unit menurut data Gaikindo."},{"q":"Lebih baik beli hybrid atau mobil bensin biasa?","a":"Kalau kamu banyak menyetir di kota yang macet, hybrid biasanya lebih hemat karena motor listriknya paling efektif di kecepatan rendah. Kalau jarak tempuhmu kecil, selisih harga hybrid butuh waktu lama untuk tertutup oleh penghematan bensin."}]'::jsonb,'# Mobil Bensin dan Hybrid Masih Layak Dibeli di 2026? Ini Kata Data Penjualan Toyota, Daihatsu, dan Honda

**Jawaban singkatnya: masih, untuk banyak orang.** Mobil listrik memang tumbuh cepat, tapi mayoritas mobil yang terjual di Indonesia tahun ini tetap bermesin bensin atau hybrid. Pertanyaannya bukan "masih layak atau tidak", tapi "apakah cocok untuk kebutuhanmu".

## Lihat dulu datanya

Menurut data Gaikindo yang dikutip [CNN Indonesia](https://cnnindonesia.com/otomotif/20260909101014-579-1401802/10-merek-mobil-terlaris-agustus-2026), penjualan ritel Agustus 2026 tercatat seperti ini untuk merek yang ada di showroom kami:

| Merek | Penjualan ritel Agustus 2026 |
|---|---|
| Toyota | 21.938 unit |
| Daihatsu | 12.100 unit |
| BYD | 6.861 unit |
| Honda | 4.117 unit |
| Jaecoo | 3.300 unit |

Toyota dan Daihatsu digabung menjual lebih dari 34 ribu unit dalam sebulan. Itu jauh di atas merek mobil listrik mana pun. BYD memang sudah naik ke urutan ketiga, dan itu pencapaian besar, tapi pasar Indonesia jelas belum "pindah" sepenuhnya.

Kenapa? Karena mobil bensin dan hybrid masih menjawab kebutuhan yang belum bisa dijawab semua mobil listrik.

## Kapan mobil bensin jadi pilihan paling masuk akal

**1. Anggaran di bawah Rp200 juta.**
Di rentang ini, pilihan mobil listrik masih sangat terbatas, sementara LCGC dan city car bensin seperti Daihatsu Sigra, Toyota Calya, Daihatsu Ayla, atau Honda Brio punya banyak varian.

**2. Butuh tujuh kursi dengan harga terjangkau.**
Toyota Avanza dan Daihatsu Xenia masih jadi standar mobil keluarga di Indonesia. Kabinnya lega, perawatannya gampang, dan harga jual kembalinya relatif terjaga.

**3. Tidak punya tempat cas.**
Kalau kamu tinggal di rumah tanpa garasi atau di kos dan apartemen tanpa fasilitas cas, mobil listrik bisa merepotkan.

**4. Sering ke luar Jawa atau ke daerah pelosok.**
SPKLU terus bertambah, tapi sebarannya belum merata. Mobil bensin bisa diisi di SPBU mana pun.

**5. Mengandalkan bengkel umum.**
Mobil bensin Toyota, Daihatsu, dan Honda bisa diservis hampir di setiap kota, bahkan di bengkel non-resmi. Suku cadangnya juga mudah ditemukan.

## Hybrid: jalan tengah yang makin populer

Kalau kamu ingin lebih irit tapi belum siap dengan mobil listrik, hybrid adalah pilihan yang paling "aman". Kamu tetap isi bensin seperti biasa, tidak perlu mengubah kebiasaan, tapi konsumsi bahan bakar turun, terutama di jalanan macet.

Beberapa nama hybrid yang sering dicari keluarga Indonesia:

- **Toyota Kijang Innova Zenix Hybrid** untuk keluarga yang butuh MPV besar.
- **Toyota Yaris Cross Hybrid** untuk SUV kompak yang irit.
- **Honda HR-V e:HEV** dan **Honda CR-V e:HEV** untuk yang suka karakter berkendara Honda.

Hybrid paling terasa manfaatnya di kota dengan lalu lintas padat, karena di kecepatan rendah motor listrik bekerja paling banyak. Di jalan tol dengan kecepatan konstan, selisih konsumsinya dengan mobil bensin biasa mengecil.

## Lalu kapan sebaiknya mulai pertimbangkan listrik?

Kalau tiga hal ini cocok dengan kondisimu, coba lirik mobil listrik juga:

- Kamu bisa mengecas di rumah.
- Jarak tempuh harianmu cukup tinggi, misalnya di atas 40 km per hari, sehingga penghematan biaya energi cepat terasa.
- Mobil ini bukan satu-satunya kendaraan di rumah, atau kamu jarang perjalanan jauh ke daerah minim SPKLU.

Panduan lengkap memilih antara listrik, PHEV, hybrid, dan bensin ada di [artikel ini](/artikel/mobil-listrik-phev-hybrid-atau-bensin). Hitungan biaya bulanannya ada di [biaya cas mobil listrik vs bensin](/artikel/biaya-cas-mobil-listrik-vs-bensin).

## Kesimpulan kami

Mobil bensin dan hybrid tidak sedang "mati". Untuk banyak keluarga Indonesia, terutama yang butuh tujuh kursi dengan anggaran terbatas atau tinggal di luar kota besar, mobil bensin masih jadi pilihan paling praktis. Hybrid adalah langkah tengah yang paling mulus.

Yang penting, beli sesuai pemakaian, bukan sesuai tren. Cek pilihan Toyota, Daihatsu, Honda, dan Hyundai di [showroom ICE](/showroom/ice), lalu minta penawaran langsung dari sales consultant resmi.

## Pertanyaan yang sering ditanyakan

**Apakah mobil bensin masih layak dibeli di 2026?**
Masih, terutama kalau anggaranmu terbatas, kamu tidak punya tempat cas, atau sering bepergian ke daerah yang belum banyak SPKLU.

**Merek mobil apa yang paling laris di Indonesia tahun 2026?**
Toyota. Pada Agustus 2026, penjualan ritel Toyota 21.938 unit, disusul Daihatsu 12.100 unit dan BYD 6.861 unit.

**Lebih baik beli hybrid atau mobil bensin biasa?**
Kalau banyak menyetir di kota yang macet, hybrid biasanya lebih hemat. Kalau jarak tempuhmu kecil, selisih harga hybrid butuh waktu lama untuk tertutup.') on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-6','hyundai-ioniq-atau-bensin-2026','Hyundai di 2026: Pilih Ioniq Listrik atau Stargazer dan Creta Bensin?','kalau kamu butuh mobil keluarga yang terjangkau, lihat **Stargazer** atau **Creta** bermesin bensin. Kalau siap beralih ke listrik, **Kona Electric** adalah pintu masuk paling murah, **Ioniq 5** pilihan paling seimbang, ','','Brand',array['hyundai']::text[],array['EV','ICE']::text[],array['harga hyundai ioniq 5 2026','hyundai kona electric harga','hyundai ioniq 9 indonesia','hyundai stargazer vs avanza','hyundai creta','mobil listrik hyundai']::text[],'Hyundai 2026: Ioniq 5, Kona Electric, atau Stargazer?','Hyundai punya pilihan listrik dan bensin sekaligus. Kami bantu kamu memilih antara Kona Electric, Ioniq 5, Ioniq 9, Stargazer, dan Creta sesuai kebutuhan.','draft','2026-12-09T13:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Berapa harga Hyundai Ioniq 5 di Indonesia?","a":"Sekitar Rp809 juta untuk Prime Standard Range hingga Rp925,6 juta untuk Signature Long Range (data Oktober 2026). Versi performa Ioniq 5 N sekitar Rp1,5 miliar."},{"q":"Mobil listrik Hyundai paling murah apa?","a":"Hyundai Kona Electric, mulai sekitar Rp565,25 juta untuk tipe Style Standard Range."},{"q":"Lebih baik Hyundai Stargazer atau mobil listrik Hyundai?","a":"Stargazer cocok untuk keluarga yang butuh tujuh kursi dengan anggaran jauh lebih rendah. Mobil listrik Hyundai seperti Kona Electric atau Ioniq 5 cocok kalau kamu bisa mengecas di rumah dan ingin biaya energi harian yang rendah."}]'::jsonb,'# Hyundai di 2026: Pilih Ioniq Listrik atau Stargazer dan Creta Bensin?

**Ringkasnya:** kalau kamu butuh mobil keluarga yang terjangkau, lihat **Stargazer** atau **Creta** bermesin bensin. Kalau siap beralih ke listrik, **Kona Electric** adalah pintu masuk paling murah, **Ioniq 5** pilihan paling seimbang, dan **Ioniq 9** untuk keluarga besar yang ingin SUV listrik tiga baris.

Hyundai cukup unik di showroom kami karena muncul di dua tempat sekaligus: di segmen mobil listrik premium dan di segmen mobil bensin. Jadi pembeli Hyundai sebenarnya punya pertanyaan yang lebih dulu harus dijawab: mau listrik atau bensin?

## Lini listrik Hyundai dan harganya

| Model | Tipe | Harga (Okt 2026) |
|---|---|---|
| Kona Electric | Style SR | Rp565,25 juta |
| Kona Electric | Prime SR / Prime LR | Rp583,5 juta / Rp634,5 juta |
| Kona Electric | Signature SR / Signature LR | Rp651,65 juta / Rp668,55 juta |
| Kona Electric | N Line | Rp689,55 juta |
| Ioniq 5 | Prime SR / Prime LR | Rp809 juta / Rp851,5 juta |
| Ioniq 5 | Signature SR / Signature LR | Rp873,9 juta / Rp925,6 juta |
| Ioniq 5 N | - | Rp1,5 miliar |
| Ioniq 6 | Signature | Rp1,237 miliar |
| Ioniq 9 | - | Rp1,547 miliar |

Sumber: [CNN Indonesia](https://www.cnnindonesia.com/otomotif/20261005101849-603-1411636/daftar-harga-terbaru-mobil-listrik-di-indonesia-per-oktober-2026). SR berarti Standard Range (baterai lebih kecil), LR berarti Long Range (baterai lebih besar, jarak tempuh lebih jauh).

### Kona Electric: SUV kompak yang praktis

Kona Electric adalah mobil listrik Hyundai yang paling mudah dijangkau. Ukurannya pas untuk kota, dan pilihan tipenya banyak. Kalau jarak tempuh harianmu tidak jauh, tipe SR sudah cukup. Kalau sering ke luar kota, pertimbangkan LR.

### Ioniq 5: yang paling sering direkomendasikan

Ioniq 5 punya desain yang langsung dikenali dan kabin yang lapang karena lantainya rata. Rentang harganya cukup lebar, dari sekitar Rp809 juta sampai Rp925,6 juta. Di kelas harga ini, pesaing terdekatnya dari brand lain antara lain XPENG G6, BYD Seal, dan Toyota bZ4X. Perbandingan harganya bisa kamu lihat di [daftar harga mobil listrik](/artikel/harga-mobil-listrik-indonesia).

### Ioniq 6 dan Ioniq 5 N: untuk penggemar

Ioniq 6 adalah sedan listrik dengan bentuk aerodinamis, sedangkan Ioniq 5 N adalah versi performa tinggi. Keduanya lebih ke pilihan hati daripada logika.

### Ioniq 9: SUV listrik tiga baris

Untuk keluarga besar yang ingin mobil listrik, Ioniq 9 menawarkan tiga baris kursi. Harganya sekitar Rp1,547 miliar, jadi pesaingnya justru MPV listrik premium seperti XPENG X9 dan Zeekr 009.

## Lini bensin dan hybrid Hyundai

Di sisi mesin konvensional, dua nama yang paling sering dicari adalah:

- **Stargazer**, MPV tujuh kursi yang bersaing langsung dengan Toyota Avanza dan Daihatsu Xenia. Kelebihannya ada di desain yang berbeda dan fitur yang cukup lengkap di kelasnya.
- **Creta**, SUV kompak untuk pasangan atau keluarga kecil yang ingin tampilan SUV dengan harga yang masih bersahabat.

Hyundai juga menawarkan **Santa Fe** dengan pilihan mesin hybrid untuk keluarga yang butuh SUV besar tapi belum siap ke listrik. Harga lengkap lini bensin dan hybrid bisa kamu cek di [halaman brand Hyundai](/brand/hyundai).

## Cara memilih di antara lini Hyundai

1. **Anggaran di bawah Rp500 juta dan butuh 7 kursi:** Stargazer.
2. **Anggaran di bawah Rp500 juta, cukup 5 kursi, suka SUV:** Creta.
3. **Anggaran Rp550-700 juta, ingin mobil listrik pertama:** Kona Electric.
4. **Anggaran Rp800-950 juta, ingin mobil listrik yang lega dan nyaman:** Ioniq 5.
5. **Anggaran di atas Rp1,5 miliar, keluarga besar:** Ioniq 9.

Masih ragu antara listrik dan bensin? Baca dulu [panduan memilih mobil listrik, PHEV, hybrid, atau bensin](/artikel/mobil-listrik-phev-hybrid-atau-bensin).

## Pertanyaan yang sering ditanyakan

**Berapa harga Hyundai Ioniq 5 di Indonesia?**
Sekitar Rp809 juta hingga Rp925,6 juta (data Oktober 2026). Ioniq 5 N sekitar Rp1,5 miliar.

**Mobil listrik Hyundai paling murah apa?**
Hyundai Kona Electric, mulai sekitar Rp565,25 juta.

**Lebih baik Hyundai Stargazer atau mobil listrik Hyundai?**
Stargazer cocok untuk keluarga yang butuh tujuh kursi dengan anggaran lebih rendah. Mobil listrik Hyundai cocok kalau kamu bisa mengecas di rumah.') on conflict (id) do nothing;
insert into articles (id,slug,title,excerpt,cover_url,category,brands,segments,keywords,meta_title,meta_description,status,publish_at,author,faq,content) values ('a-7','biaya-cas-mobil-listrik-vs-bensin','Biaya Cas Mobil Listrik di Rumah vs Isi Bensin: Hitungan Nyata per Bulan','dengan pemakaian 1.500 km per bulan, mengecas mobil listrik di rumah menghabiskan sekitar **Rp430 ribu**. Mobil bensin dengan konsumsi 13 km/liter butuh sekitar **Rp1,15 juta** untuk Pertalite. Selisihnya lebih dari Rp70','','Panduan',array['byd','geely','jaecoo','xpeng','zeekr','denza','hyundai','toyota','honda','daihatsu']::text[],array['EV','PHEV','ICE']::text[],array['biaya cas mobil listrik di rumah','berapa biaya cas mobil listrik','mobil listrik vs bensin lebih hemat mana','daya listrik untuk cas mobil listrik','tarif spklu','apakah mobil listrik kena ganjil genap']::text[],'Biaya Cas Mobil Listrik vs Bensin per Bulan, Dihitung Jujur','Berapa biaya cas mobil listrik di rumah dibanding isi bensin, hybrid, dan PHEV untuk 1.500 km per bulan? Ini hitungannya, lengkap dengan rumus untuk menghitung sendiri.','draft','2026-12-10T01:00:00.000Z','[ISI NAMA PENULIS/EDITOR]','[{"q":"Berapa biaya cas mobil listrik di rumah per bulan?","a":"Untuk pemakaian 1.500 km per bulan, sekitar Rp430 ribu dengan tarif listrik rumah tangga Rp1.699,53/kWh dan efisiensi 6,5 km/kWh. Angkanya bisa lebih rendah atau lebih tinggi tergantung mobil, gaya menyetir, dan tarif PLN-mu."},{"q":"Lebih hemat mana, mobil listrik atau mobil bensin?","a":"Mobil listrik jauh lebih hemat untuk biaya energi. Dengan asumsi 1.500 km per bulan, biaya cas di rumah sekitar Rp430 ribu, sedangkan mobil bensin dengan konsumsi 13 km/liter butuh sekitar Rp1,15 juta untuk Pertalite."},{"q":"Berapa daya listrik rumah yang dibutuhkan untuk cas mobil listrik?","a":"Charger portabel berdaya kecil umumnya bisa dipakai di rumah 3.500 VA ke atas, tapi pengecasan jadi lama. Wall charger sekitar 7 kW biasanya butuh daya 7.700 VA atau lebih. Konsultasikan ke dealer dan PLN sebelum memasang."}]'::jsonb,'# Biaya Cas Mobil Listrik di Rumah vs Isi Bensin: Hitungan Nyata per Bulan

**Jawabannya:** dengan pemakaian 1.500 km per bulan, mengecas mobil listrik di rumah menghabiskan sekitar **Rp430 ribu**. Mobil bensin dengan konsumsi 13 km/liter butuh sekitar **Rp1,15 juta** untuk Pertalite. Selisihnya lebih dari Rp700 ribu per bulan, atau sekitar Rp8,7 juta per tahun.

Tapi angka itu sangat bergantung pada asumsi. Jadi di bawah ini kami tunjukkan cara menghitungnya, supaya kamu bisa memasukkan angka milikmu sendiri.

## Asumsi yang kami pakai

| Komponen | Angka |
|---|---|
| Jarak tempuh | 1.500 km per bulan (sekitar 50 km per hari) |
| Tarif listrik rumah (golongan R-1, 3.500-5.500 VA) | Rp1.699,53 per kWh |
| Tarif SPKLU fast charging | sekitar Rp2.467 per kWh |
| Pertalite | Rp10.000 per liter |
| BBM RON 92 | Rp12.500 per liter |
| Efisiensi mobil listrik | 6,5 km per kWh |
| Efisiensi mobil bensin | 13 km per liter |
| Efisiensi hybrid | 20 km per liter |
| Rugi daya saat cas di rumah | sekitar 10% |

Tarif dan harga BBM bisa berubah. Selalu cek angka terbaru dari PLN dan Pertamina sebelum menghitung.

## Hitungannya, satu per satu

### Mobil listrik, dicas di rumah

1.500 km ÷ 6,5 km/kWh = 231 kWh.
Ditambah rugi daya 10% menjadi sekitar 254 kWh.
254 kWh × Rp1.699,53 = **sekitar Rp432 ribu per bulan.**

### Mobil listrik, selalu dicas di SPKLU fast charging

231 kWh × Rp2.467 = **sekitar Rp570 ribu per bulan.**

Masih jauh lebih murah dari bensin, tapi selisihnya mengecil. Inilah kenapa tempat cas di rumah sangat menentukan.

### Mobil bensin

1.500 km ÷ 13 km/liter = 115 liter.
115 liter × Rp10.000 (Pertalite) = **sekitar Rp1,15 juta.**
Kalau pakai RON 92: 115 liter × Rp12.500 = **sekitar Rp1,44 juta.**

### Hybrid (HEV)

1.500 km ÷ 20 km/liter = 75 liter.
75 liter × Rp12.500 = **sekitar Rp940 ribu per bulan.**

### PHEV

Ini paling sulit dihitung karena tergantung seberapa rajin kamu mengecas. Misalkan 70% perjalanan memakai listrik dan 30% memakai bensin:

- Listrik: 1.050 km ÷ 5,5 km/kWh (PHEV biasanya lebih berat) = 191 kWh, plus rugi daya menjadi sekitar 210 kWh × Rp1.699,53 = sekitar Rp357 ribu.
- Bensin: 450 km ÷ 15 km/liter = 30 liter × Rp12.500 = Rp375 ribu.
- Total: **sekitar Rp730 ribu per bulan.**

Kalau PHEV jarang dicas, biayanya bisa mendekati mobil bensin biasa.

## Rangkuman

| Jenis | Biaya energi per bulan (1.500 km) | Biaya per km |
|---|---|---|
| Mobil listrik, cas di rumah | sekitar Rp432 ribu | sekitar Rp290 |
| Mobil listrik, cas di SPKLU | sekitar Rp570 ribu | sekitar Rp380 |
| PHEV (70% listrik) | sekitar Rp730 ribu | sekitar Rp490 |
| Hybrid (RON 92) | sekitar Rp940 ribu | sekitar Rp630 |
| Bensin (Pertalite) | sekitar Rp1,15 juta | sekitar Rp770 |
| Bensin (RON 92) | sekitar Rp1,44 juta | sekitar Rp960 |

## Rumus untuk menghitung sendiri

**Mobil listrik:**
(jarak per bulan ÷ efisiensi km/kWh) × 1,1 × tarif listrik per kWh

**Mobil bensin atau hybrid:**
(jarak per bulan ÷ efisiensi km/liter) × harga BBM per liter

Efisiensi resmi tiap model bisa kamu lihat di halaman spesifikasinya di website ini. Angka di jalan biasanya sedikit lebih boros dari klaim pabrikan, terutama kalau AC menyala terus dan jalanan macet.

## Butuh daya listrik berapa untuk cas di rumah?

Ini pertanyaan yang hampir selalu muncul setelah orang menghitung biaya.

- **Charger portabel berdaya kecil** umumnya bisa dipakai di rumah dengan daya 3.500 VA ke atas, tapi pengecasan bisa makan waktu semalaman atau lebih.
- **Wall charger sekitar 7 kW** biasanya butuh daya rumah 7.700 VA atau lebih supaya tidak "jeglek" saat AC dan peralatan lain menyala bersamaan.

Banyak dealer menawarkan paket wall charger dan bantuan menaikkan daya PLN. Tanyakan ini saat meminta penawaran, karena nilainya bisa jutaan rupiah.

## Biaya lain yang sering terlupa

Biaya energi hanya satu bagian. Saat membandingkan, pertimbangkan juga:

- **Servis berkala.** Mobil listrik tidak perlu ganti oli mesin, busi, atau filter bensin, jadi servis rutinnya cenderung lebih sederhana.
- **Pajak tahunan.** Pajak kendaraan listrik di banyak daerah lebih rendah, tapi aturannya berbeda per provinsi.
- **Ganjil genap.** Di Jakarta, mobil listrik selama ini dikecualikan dari aturan ganjil genap. Cek aturan terbaru Pemprov DKI.
- **Harga beli dan nilai jual kembali.** Selisih harga beli dengan mobil bensin sekelas perlu ikut dihitung. Daftar harga lengkap ada di [artikel harga mobil listrik](/artikel/harga-mobil-listrik-indonesia).

## Jadi, worth it?

Kalau kamu menyetir sekitar 50 km per hari dan bisa mengecas di rumah, penghematan sekitar Rp700 ribu per bulan itu nyata. Dalam lima tahun, angkanya bisa mendekati Rp45 juta, belum termasuk hematnya servis.

Kalau pemakaianmu jauh lebih sedikit, misalnya 300-500 km per bulan, selisihnya mengecil dan mobil bensin atau hybrid bisa jadi lebih masuk akal. Panduan lengkapnya ada di [mobil listrik, PHEV, hybrid, atau bensin](/artikel/mobil-listrik-phev-hybrid-atau-bensin).

## Pertanyaan yang sering ditanyakan

**Berapa biaya cas mobil listrik di rumah per bulan?**
Untuk 1.500 km per bulan, sekitar Rp430 ribu dengan tarif Rp1.699,53/kWh dan efisiensi 6,5 km/kWh.

**Lebih hemat mana, mobil listrik atau mobil bensin?**
Mobil listrik jauh lebih hemat untuk biaya energi: sekitar Rp430 ribu per bulan dibanding sekitar Rp1,15 juta untuk mobil bensin dengan Pertalite.

**Berapa daya listrik rumah yang dibutuhkan untuk cas mobil listrik?**
Charger portabel kecil umumnya bisa di 3.500 VA ke atas. Wall charger sekitar 7 kW biasanya butuh 7.700 VA atau lebih.') on conflict (id) do nothing;
insert into keywords (id,keyword,intent,volume,difficulty,target_url,cluster) values ('k-1','harga byd atto 3','transaksional',0,0,'/mobil/byd-atto-3','Harga mobil') on conflict (id) do nothing;
insert into keywords (id,keyword,intent,volume,difficulty,target_url,cluster) values ('k-2','mobil listrik termurah 2026','komersial',0,0,'/artikel','EV') on conflict (id) do nothing;
insert into keywords (id,keyword,intent,volume,difficulty,target_url,cluster) values ('k-3','phev adalah','informasional',0,0,'/artikel/mobil-listrik-phev-hybrid-atau-bensin','Edukasi') on conflict (id) do nothing;
insert into promos (id,brand_id,title,description,badge,start_at,end_at,active,sort) values
 ('p-1','b-byd','DP mulai 10% untuk BYD Atto 3','Cicilan ringan dengan leasing rekanan, termasuk wallbox charger gratis.','DP 10%',now()-interval '3 day',now()+interval '25 day',true,1),
 ('p-2','b-toyota','Tukar tambah Toyota bonus Rp 10 juta','Bawa mobil lama kamu, dapat potongan tambahan untuk semua model bensin dan hybrid.','Trade-in',now()-interval '1 day',now()+interval '30 day',true,2),
 ('p-3','b-xpeng','Test drive XPENG di rumah','Unit G6 dan X9 diantar ke rumah untuk area Jabodetabek. Gratis, tanpa komitmen.','Gratis',now()-interval '5 day',now()+interval '20 day',true,3)
on conflict (id) do nothing;
