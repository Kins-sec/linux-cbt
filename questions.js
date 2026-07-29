const quiz = [

{
id:1,
number:"1",
q:"다음 중 리눅스 기본 디렉터리에 대한 설명으로 틀린 것은?",
c:["/bin에는 기본 실행파일들, 즉 사용자 명령어들이 있다.","/etc에는 시스템 관리시 필요한 설정파일들이 있다.","/opt에는 각 장치에 필요한 socket 및 log파일들이 있다.","/proc에는 시스템 관리를 목적으로 메모리상에 만들어 놓은 가상 디렉터리로서, 디렉터리내의 파일들은 현재 시스템 설정을 보여준다."],
a:2,
explain:"/opt 응용프로그램 설치를 위한 폴더 Add-On (응용)소프트웨어 패키지가 설치됩니다. 레드햇 리눅스는 이 디렉토리를 구성하지 않습니다. 패키지 매니저가 설치와 삭제를 수행. 대부분의 로그 파일은 /var/log 파일에 저장됩니다. 리눅스 디렉터리 /dev [Device : 장치] – 마운트 지점을 제공 시스템에 장착되어 있는 주변 장치(마우스, 키보드, 모니터,그래픽카드, CD롬, 하드디스크 등)을 파일로 처리하여 저장하고 있습니다.(드라이버) /etc [Etcetera : 기타, 여러가지, 잡동사니] 시스템 설정 파일이 들어 있는 폴더 입니다. 사용자 정보를 가지고 있는 passwd (/etc/shadow에 저장됨), 그룹정의 파일인 group, 프린터 목록파일 printcap, 자동으로 마운트 되는 파일 시스템을 등록해 두는 파일 시스템 테이블 fstab, 각종 네트워크관련 파일과 기본적인 시스템 환경 결정 파일들이 있습니다. /bin [Binary : 2진법의] – 외부명령어 위치( 명령어 실행 전에 fork(서브프로세스)가 실행됨.) (/bin/bash) 기본적인 파일처리 명령, 텍스트 처리 명령, 네트워크 처리 명령 등 여러 가지의 명령어들이 실행 파일의 형태로 저장되어 있습니다. 이 안에 있는 명령어들은 어떠한 경로에 있던지 실행되게 되어 있으므로 꼭 이 경로로 와서 실행할 필요는 없습니다. /lib [Library : 도서관, 서재등] 시스템과 응용프로그램에서 사용하는 대부분의 라이브러리가 들어 있는 디렉터리 입니다. 이 폴더는 중요한 부분이므로 임의 조작을 하지 않는 것이 좋습니다. /home 사용자 계정을 만들면 사용자 계정의 이름과 동일한 디렉터리가 /home 디렉터리 아래에 만들어 집니다. 이 디렉터리는 사용자 계정마다 기본적으로 제공되는 것으로, 새로 등록한 사용자는 이 디렉터리 안에서만 컴퓨터를 사용할 수 있습니다. 다른 디렉터리의 이동 시 허가 받지 않은 경로는 이용이 제한됩니다. 허가와 금지는 “시스템 관리자”가 지정할 수 있습니다. 개인용 공간으로 이해 하시면 되겠습니다. /root 이곳은 root 사용자만 사용이 가능합니다. 일반 사용자들의 출입이 엄격하게 금지되어 있는 공간입니다. /proc [Process] 커널과 프로세스를 위한 가상 파일 시스템 디렉터리, ‘가상파일시스템’에 메모리에 존재하는 작업들이 파일 형태로 존재함. 이 디렉터리는 시스템의 CPU정보가 있는 cpuinfo파일과 사용중인 인터럽트 목록과 인터럽트 발생 번호가 나오는 interrupts파일, 사용중인 I/o주소 목록을 확인하는 ioports파일, PCI BIOS정보를 보여주는 pci파일, 시스템 통계를 보여주는 stat파일 등이 있습니다. /boot 리눅스 계열에서 OS 부팅에 사용되는 파일을 담는 폴더, GRUB[부트로더), lost+found [fsck등에서 발견된 결함이 있는 파일에 대한 정보를 보관] /sbin [System Binary] 파일 시스템 처리 명령, 네트워크 인터페이스 설정 명령, 시스템 초기화 명령, 커널 모듈의 관리 명령 등 시스템의 전반적인 관리 명령어들이 있는 디렉터리 입니다. 이 디렉터리 파일의 사용은 root 계정 에게만 허가되어 있습니다. /tmp [Temporary : 일시적인, 임시](기본적으로 Sticky-bit가 설정됨) 어떤 작업을 위해서 임시로 파일을 생성하는 공간입니다. 주로 사용자들의 프로그램에서 임시로 읽어 들여야 하는 입,출력 파일들을 저장하는 곳입니다. /var [Variable Data] 시스템을 가동하면서 생기는 각종 임시 파일을 저장하는 디렉터리 입니다.(/var/log 대부분의 로그파일, 전자 메일, 프린트 관련 파일 저장) 커널 메시지를 기록하는 파일, 그리고 각종 스풀링이 필요한 파일들 *스풀링은 프린터 인쇄 명령 시 프린터와 CPU간 속도 차이를 극복하고자 생긴 기능으로 CPU에서 일정 저장공간에 인쇄할 목록을 쌓아두고 프린터는 해당 목록의 인쇄를 순서대로 진행하는 것을 말합니다. /usr[Universal System Resources] 시스템, 응용프로그램에서 필요한 파일들이 저장되어 있는 디렉터리입니다. 설치 할 때 하드디스크에서 가장 많은 용량을 지정해 주어야 하는 디렉터리 입니다. /opt [OPeraTion] Add-On (응용)소프트웨어 패키지가 설치됩니다. 레드햇 리눅스는 이 디렉터리를 구성하지 않습니다. 패키지 매니저가 설치와 삭제를 수행. /lost+found 파일 시스템 복구를 위한 fsck의 링크 디렉터리"
},

{
id:2,
number:"1-1",
q:"다음 중 사용자 추가 시에 기본적으로 제공되는 파일이나 디렉터리를 추가하려고 할 때 이용하는 디렉터리로 알맞은 것은?",
c:["/etc/default/useradd","/etc/skel","/etc/login.defs","/var/spool"],
a:1,
explain:"/etc/login.defs : 전체 사용자 계정의 기본정책이 설정된 파일 /etc/default/useradd : 계정 생성 시 적용되는 기본 정책 /etc/skel : 계정의 홈 디렉토리에 제공 할 기본 환경설정 파일 사용자 계정을 생성 했을 때 skel 디렉터리에 있는 파일들이 자동으로 사용자 홈 디렉터리로 복사됨 /var/spool : 프린터 작업처리를 기다라는 파일이 임시로 저장되는 공간"
},

{
id:3,
number:"2",
q:"다음 중 콘솔 모드나 터미널 창에서 로그아웃하는 방법으로 틀린 것은?",
c:["logout","exit","[Ctrl]+[c]","[Ctrl]+[d]"],
a:2,
explain:"Ctrl + c는 로그아웃이 되지 않습니다. 로그아웃과 정상적인 시스템 종료는 차이가 있습니다. 정상적인 종료를 말 그대로 리눅스 시스템을 종료한다는 의미 즉 전원이 off 됨을 의미하구요. 리눅스 시스템은 ON 되어 있는 상태에서 현 사용자만 로그아웃(연결종료)을 한다는 의미입니다. logout, exit, Ctrl + d는 모두 로그아웃과 같은 결과를 냅니다. ctrl + c는 주로 리눅스 명령어를 실행하다 \"중지\"시킬 때 사용합니다. 프로세스 시그널에서 SIGINT 즉 Interrupt신호(현재 실행 중인 프로그램을 중지)에 사용됩니다."
},

{
id:4,
number:"3",
q:"다음 (괄호) 안에 들어갈 명령으로 알맞은 것은?\n\n[kaituser@www ~]$(       )\n\n/home/kaituser",
c:["which","whereis","pwd","cd"],
a:2,
explain:"which 명령어는 특정 명령어의 위치를 찾아주는 명령어입니다. ‘which [명령어]’와 같은 방식으로 사용됩니다. 예) which find → /usr/bin/find. whereis는 명령어의 실행파일 위치, 소스 위치, man 페이지 파일의 위치를 찾아주는 명령어입니다. 이 또한 whereis만 사용되지 않고 'whereis [명령어]'와 같이 사용됩니다. 예) whereis find. 참고로 위치를 찾는 명령어 중 locate도 있습니다. locate는 다양한 패턴의 파일들을 찾고자 할 때 매우 유용하게 사용됩니다. pwd는 print working directory의 약자로, 현재 작업 중인 디렉토리의 절대 경로를 출력하는 명령어입니다. cd는 change directory를 뜻하며, 디렉토리 간 이동을 할 때 사용하는 명령어입니다."
},

{
id:5,
number:"3-1",
q:"다음 중 man 명령 실행과 가장 관계가 깊은 명령어로 알맞은 것은?",
c:["cat","more","less","which"],
a:2,
explain:"man, cat, more, less는 문서 파일의 내용을 읽을 때 사용하는 명령어들 입니다. man과 less는 페이지 단위로 내용을 확인 해 볼 수 있습니다. 그리고 man과 less는 이미 지나간 페이지도 다시 돌아와서 볼 수 있습니다. 페이지 단위 출력이지만 한 줄씩 내용을 살펴 볼 수도 있습니다. which 명령어는 특정 명령어의 위치를 찾아주는 명령어입니다. ‘which [명령어]’와 같은 방식으로 사용됩니다. 예)which find → /usr/bin/find more : 파일을 읽어 화면에 화면 단위로 끊어서 출력하는 명령어 cat : 파일의 내용을 한 번에 모든내용을 출력 less : 파일을 읽어 화면에 출력하는 명령어 more는 파일의 위에서 아래 방향으로만 출력 됩니다. 그렇기 때문에 지나간 내용을 다시 볼 수 없습니다. 반면 less는 한 번에 보여지는 만큼만 읽어서 출력하기 때문에 대용량의 파일을 열어 볼 때 빠르게 사용 할 수 있습니다.(man도 사용법이 유사합니다.)"
},

{
id:6,
number:"3-1",
q:"다음 중 pwd 명령어에 대한 설명으로 알맞은 것은?",
c:["사용자의 password를 수정하기 위한 명령이다.","작업 중인 디렉터리의 경로를 알기 위한 명령이다.","사용자의 홈 디렉터리를 알기 위한 명령이다.","디렉터리에 존재하는 파일의 개수를 알기 위한 명령이다."],
a:1,
explain:"pwd는 print working directory의 줄임말로, 현재 작업 중인 디렉터리 즉 사용자가 현재 있는 위치를 파악하고자 할 때 사용하는 명령어입니다."
},

{
id:7,
number:"3-2",
q:"다음중 which 명령 실행과 가장 관계가 깊은 환경변수로 알맞은 것은?",
c:["TERM","PS1","PATH","DISPLAY"],
a:2,
explain:"which 명령어는 특정 명령어의 위치를 찾아주는 명령어입니다. ‘which [명령어]’와 같은 방식으로 사용됩니다. 예)which find → /usr/bin/find TERM은 터미널 설정과 관련된 것이고, PS1은 명령 프롬포트, DISPLAY은 모니터 출력과 관련된 부분입니다. 위에서 which는 명령어의 위치와 관련된 것으로 경로(PATH) 환경 변수와 과련이 있습니다."
},

{
id:8,
number:"4",
q:"userdel명령어로 계정을 삭제할 때, 해당 계정 홈 디렉터리의 하위 디렉터리까지 삭제하는 옵션은?",
c:["-r","-R","-d","-D"],
a:0,
explain:"userdel : 계정삭제[계정만 삭제} userdel -r : 계정에 대한 모든 정보 삭제[계정+홈 디렉터리도 삭제] userdel -f : 계정을 강제로 삭제 userdel -R : useradd -D : 해당 계정의 기본 홈 디렉터리에 대한 정보 확인"
},

{
id:9,
number:"5",
q:"다음 설명에 해당하는 명령으로 알맞은 것은?\n\nv하나의 파일을 여러 개의 작은 파일로 분리하는 명령으로 옵션을 지정하지 않고 실행하면 1000줄 단위로 파일을 분리한다.",
c:["cut","sort","split","wc"],
a:2,
explain:"cut : 각 줄마다 필요한 부분만 잘라내어 반환해주는 명령어 옵션 -d: 구분자 설정(기본적으로 구분자를 tab 문자로 사용) -f: 추출할 위치 또는 구간 설정 sort : 숫자순, 알파벳 순으로 정렬해주는 명령어 옵션 -r: 내림차순 정렬(기본적으로 오름차순) -t: 구분자 지정 -k: 정렬할 열 지정 -n: 숫자로 해석해서 값의 크기로 정렬 -b: 포함된 공백 무시 split : 큰 파일을 여러 작은 파일로 나눌때 사용하는 명령어 옵션없이 사용하면 분할파일 뒤에 영문 2자리가 추가되어 구분됨.(파일명_aa,파일명_ab, 파일명_ac) 분할 기준은 하나의 파일이 1,000라인으로 분할 옵션 -b : 분할 기준으로 바이트 단위로 지정 -c : 라인을 기준으로 지정 다만 뒤에 바이트를 함께 사용하여 제한 -l : 순수하게 라인수를 기준으로 파일분할 -n : 파일을 균등하게 분할 -d : 분할되는 파일의 뒤에 영문이 아닌 숫자로 지정(0부터시작) -a : 분할되는 파일의 뒤에 영문개수로 지정(aaa, aab,aac순) wc : 파일의 단어,문자, 라인 수를 세어주는 명령어 사용법 : wc[옵션][파일명] -c : 문자 수만 -m : 캐릭터 수만 -l : 라인(줄) 수만 -w : 단어 수만 -L : 가장 긴 문장의 길이"
},

{
id:10,
number:"6",
q:"오류 메시지를 파일로 저장하기 위한 방향 재지정 명령으로 알맞은 것은?",
c:["cat nofile 0> error_log_file","cat nofile 1> error_log_file","cat nofile 2> error_log_file","cat nofile > error_log_file"],
a:2,
explain:"리다이렉션 명령어는 한글로 풀어 보면 ‘방향 재지정 명령어’라고 합니다. 화살표의 방향으로 명령어가 진행된다고 보시면 됩니다. 예로 ls > ls.txt라고 하면 ls명령어를 실행하고 결과를 ls.txt 파일에 저장한다입니다. 그럼 이것은 입력일까요? 아니면 출력일까요? 기준은 왼쪽에 있는 명령어가 기준이 됩니다. 명령어에서 오른쪽으로 > 진행이 되면 출력, < 왼쪽으로 진행이 되면 입력이 됩니다. 왜냐하면 ls라는 명령어의 결과를 ls.txt라는 파일로 출력을 한 것입니다. 반대로 head < ls.txt를 하면 ls.txt 파일의 내용 중 10줄을 head로 보낸다는 내용이 됩니다. 고로 이것은 입력이 됩니다. 그래서 리다이렉션 명령어라는 이름을 갖고 있습니다. 또한 리다이렉션 은 0은 표준입력이고, 1은 표준출력, 2는 표준에러로 정의되어 있습니다. 오류 메시지를 파일로 저장하기 위한 것이므로 cat nofile 2> error_log_file이며, 해석하면 다음과 같습니다. nofile의 내용 중에서 표준오류(2>)를 error_log_file에 저장하시오.(출력)"
},

{
id:11,
number:"7",
q:"다음 중 부트 매니저가 설치되는 영역으로 알맞은 것은?",
c:["MBR","Primary Partition","Extend Partition","Logical Partition"],
a:0,
explain:"부트 매니저가 필요한 이유는 멀티부팅이 필요할 때입니다. 여러 개의 OS가 설치되어 있는 상황에서 어떤 OS로 부팅할지를 결졍해 주는 것이 바로 부트로더 또는 부트 매니저라고 부릅니다. 리눅스에서는 GRUB가 멀티부팅과 관련된 부트로더입니다. 대체로 부트로더는 디스크에서 제일로 먼저 읽히게 되는 MBR에 설치를 하여 이용합니다. 참고로 반드시 MBR에 설치해야 하는 것은 아닙니다. 참고로 MBR는 Master Boot Record로 첫 번째 디스크의 첫 번째 섹터에 512바이트의 크기로 존재합니다."
},

{
id:12,
number:"8",
q:"CD-ROM이 IDE 장치의 Secondary Slave로 연결되어 있을 때, 일반적으로 사용하는 장치 파일 이름은?",
c:["/dev/h4d","/dev/hdd","/dev/hdd1","/dev/hd4"],
a:1,
explain:"리눅스의 기본적인 하드디스크와 파티션에 대한 개념은 아래와 같습니다. - 규칙1 : 사용하는 하드디스크의 수를 a, b, c, d와 같이 사용합니다. - 규칙2 : 각 하드디스크에 파티션이 나뉜 수는 1,2,3,4와 같이 사용됩니다. IDE 하드디스크 : hda, hdb와 같이 표현(3개의 하드디스크)/파티션은 1,2,3과 같이 표현 (hda1, hda2) had에 2개의 파티션으로 나뉨 SATA, SCSI 하드디스크 : sda, sdb와 같이 표현/파티션은 1,2,3과 같이 표현(sda1, sda2) GRUB에서는 하드디스크가 IDE, SATA,SCSI방식을 구분하지 않으며, hd0, hd1, hd2와 같이 표현합니다. 또한 파티션이 나뉠 때도 hd0,0 hd0,1 hd0,2와 같이 사용합니다.(hd0,0은 첫번째 하드디스크의 첫 번째 파티션을 뜻합니다.) 문제에서는 IDE장치의 Secondary Slave라고 하였습니다. IDE케이블은 하나의 케이블에 2개를 연결할 수 있는데.....첫 번째 케이블을 Primary라고 부르며, 첫 번째로 연결되는 하드디스크를 Master, 두 번째 연결되는 것을 Slave라고 합니다. 두 번째 케이블은 Secondary 라고 부르면 또한 첫 번째 장치를 Master, 두 번째 장치를 Slave라고 합니다. 그러니 순서상 4번째 장치로 인식이 되면서 /dev/hdd로 표현이 됩니다. 별도 파티션에 대한 내용은 없었으므로 끝에 숫자 표기는 없습니다."
},

{
id:13,
number:"8-1",
q:"다음 중 E-IDE 타입의 디스크를 Secondary Slave에 연결했을 때 인식하는 장치 타입으로 알맞은 것은?",
c:["/dev/hda","/dev/hdb","/dev/hdc","/dev/hdd"],
a:3,
explain:"문제에서는 IDE장치의 Secondary Slave라고 하였습니다. IDE케이블은 하나의 케이블에 2개를 연결할 수 있는데.....첫 번째 케이블을 Primary라고 부르며, 첫 번째로 연결되는 하드디스크를 Master, 두 번째 연결되는 것을 Slave라고 합니다. 두 번째 케이블은 Secondary 라고 부릅니다. 또한 두번째 케이블의 첫 번째 연결되는 하드디스크를 Master, 두 번째 장치를 Slave라고 합니다. 그러니 순서상 4번째 장치로 인식이 되면서 /dev/hdd로 표현이 됩니다. 별도 파티션에 대한 내용은 없었으므로 끝에 숫자 표기는 없습니다."
},

{
id:14,
number:"9",
q:"다음 중 특정 도메인이 사용하는 IP 주소를 조회하는 명령으로 틀린 것은?",
c:["nslookup","host","hostname","dig"],
a:2,
explain:"네임서버로 부터 정보를 가져올 수 있는 명령어는 nslookup, host, dig등이 있습니다. nslookup는 name server 관련한 조회를 할 수 있는 명령어입니다. nslookup도 아래의 dig처럼 query-type을 이용합니다. 예)nslookup -type=ns ihd.or.kr dig는 Domain Information Groper의 약자로 네임서버로 부터 정보를 가져와 보여 줍니다. dig [@server] [domain] [query type] query-type 옵션 a : 도메인의 아이피 정보 any : 지정된 도메인의 모든 정보 mx : 지정한 도메인의 메일서버 정보 ns : 네임서버 정보 soa : soa 정보 host는 도메인(호스트)명은 알고 있는데 ip주소를 모르거나 혹은 그 반대의 경우에 사용하는 명령어입니다. host [옵션] [도메인 혹은 IP주소] [DNS서버] hostname은 말 그대로 host의 name을 뜻하며, 리눅스 시스템에 로그인 했을 때의 계정명이 호스트네임이 됩니다."
},

{
id:15,
number:"10",
q:"다음 중 10분 후에 시스템을 종료하는 명령으로 알맞은 것은?",
c:["shutdown -h +10","shutdown -h 10m","shutdown -h +10m","shutdown -h 10minute"],
a:0,
explain:"리눅스시스템의 종료는 shutdown이라는 명령어를 사용합니다. shutdown 시스템을 재시작하거나 전원을 종료하는 명령어이며, root권한자만 사용 가능합니다. shutdown [option] 시간 [경고메세지] -r : 시스템을 재시작 -P : 강제로 시스템 종료 (대문자) -h : 시스템을 종료 -c : 예약된 종료 명령을 취소. -k : 실제로 종료 명령을 수행하지 않고 종료된다는 메시지만 출력. +m : m분 후에 시스템을 종료(위의 다른 명령어들과 함께 사용됨) 이외에도 시스템을 종료하는 명령어는 halt, poweroff, init 0이 있습니다. 주의: 로그아웃이 아닌 시스템 종료라는 점을 명심 shutdown -r, reboot와 init 6은 재부팅을 의미합니다. 예로 shutdown -h +10을 하면 10분 후에 종료한다는 의미입니다. shutdown -h 20:00 를 하면 pm8시에 종료한다는 의미이구요."
},

{
id:16,
number:"11",
q:"다음 중 상용판 리눅스로 알맞은 것은?",
c:["CentOS","Scientific Linux","RHEL","Fedora"],
a:2,
explain:"RHEL은 유료 라이선스로 판매되는 대신 레드햇 측이 기술지원을 제공하고 있습니다. Red Hat EnterPrise Linux의 약자로 RHEL로 불리고 있습니다. 사이언티픽 리눅스(Scientific Linux, SL)는 페르미 국립 가속기 연구소가 만든 리눅스 배포판입니다. 레드햇 엔터프라이즈 리눅스 기반의 자유 및 오픈 소스 운영 체제로서이지만 상용 배포판에 근접하도록 만들어 졌다고 합니다."
},

{
id:17,
number:"12",
q:"현재 접속되어 있는 모든 사용자들에게 메시지를 보낼 때 사용되는 명령어는?",
c:["echo","message","talk","wall"],
a:3,
explain:"echo는 문자열을 그대로 출력해 주는 명령어입니다. message는 메시지 응답 가능 및 불가를 설정하는 명령어입니다. talk는 로그인한 사용자끼리 대화시에 사용하는 명령어입니다. wall은 시스템에 로그인한 모든 사용자에게 메시지 보내기 하는 명령어입니다."
},

{
id:18,
number:"13",
q:"다음 중 슬랙웨어 계열 리눅스에 속하는 배포판으로 틀린 것은?",
c:["Salix OS","Vector Linux","SUSE","Knoppix"],
a:3,
explain:"③ SUSE (SUSE Linux Enterprise Server) SUSE는 RPM 패키지 형식을 사용하는 Red Hat 계열이 아닌, 데비안 계열(Debian/Ubuntu)과 함께 양대 산맥을 이루는 독자적인 계열의 상용 리눅스입니다. 슬랙웨어계열 : Slax 또는 Slax OS,Vector Linux,DeLi Linux,Frugalware,Salix OS 레드햇 계열 : Redhat Enterprise Linux,CentOS,Fedora,AnNyung Linux(안녕),Oracle Enterprise Linux,타이젠 데비안계열 : 우분투, 민트, Kali Linux, knoppix, crunchBang Linux, Steam OS, Damn Small Linux, elementary OS, 기린, 하모니카 등 ④ Knoppix: CD나 USB로 부팅하여 설치 없이 사용할 수 있는 라이브(Live) CD이며, 슬랙웨어 기반(과거에는 데비안 기반)으로 만들어졌습니다 맨드리바계열 : Open Mandriva, Mageia, PCLinuxOS 안드로이드계열 : Android, chrome OS, Remix OS, Polaris OS"
},

{
id:19,
number:"14",
q:"리눅스의 섀도우 패스워드(Shadow Password)에 대한 설명으로 맞는 것은?",
c:["사용자의 패스워드를 한번 더 암호화하여 보안을 강화 시키는 기능","UNIX 네트워크에서 일반적으로 사용되는 네트워크 인증기능","방화벽을 이용하여 보안을 강화하는 기능","웹 사이트의 패스워드를 기억하여 다음 방문시 자동으로 패스워드를 입력하는 기능"],
a:0,
explain:"사용자 계정이 만들어지면 /etc/passwd에 해당 계정에 대한 정보들이 저장됩니다. 위의 정보에서 2필드 부분이 x로 표시되며 한번 더 암호화를 하여 보안을 강화합니다. x로 된 부분은 /etc/shadow 라는 곳에 아래와 같은 형태로 저장이 됩니다. 2필드 패스워드 부분이 상당히 복잡하게 암호화 되어 있는 것을 볼 수 있습니다."
},

{
id:20,
number:"14-1",
q:"섀도 패스워드(Shadow Password)를 사용할 때, /etc/passwd파일에 포함된 내용으로 틀린 것은?",
c:["uid","gid","패스워드","로그인 셸"],
a:2,
explain:"/etc/shadow를 사용하게 되면, /etc/passwd에 있는 필드 중 2번째 필드의 패스워드 부분이 표시되지 않습니다. 이유는 패스워드 부분만 따로 떼어서 /etc/shadow에 암호화 되어 저장이 된다는 의미입니다."
},

{
id:21,
number:"15",
q:"다음 각 명령어에 대한 설명으로 틀린 것은?",
c:["head : 파일의 처음 부분을 보여준다.","tail : 파일의 마지막 부분을 보여준다.","uniq : 파일의 내용을 줄 단위로 정렬하여 디스플레이 한다.","file :  파일의 종류를 알고자 할 때 사용한다."],
a:2,
explain:"uniq : 중복된 내용의 행을 하나의 행으로 만들어 주는 명령어(중복을 제거) uniq -c를 하면 중복된 갯 수를 count함. head : 파일의 앞 부분부터 확인하는 명령어 head -10 file.txt를 하면 file의 앞 부분 10줄에 대한 내용을 출력 tail : 파일의 끝 부분을 확인하는 명령어 tail -10 file.txt를 하면 file.txt의 끝 부분 10 줄에 대한 내용을 출력 file : file의 종류 확인 및 파일 속성 값을 확인하는 명령어"
},

{
id:22,
number:"15-1",
q:"다음 (괄호) 안에 들어갈 파일명으로 알맞은 것은?\n\n[root@ihd~]head -5 (괄호)\n\nroot:$6$1T7Hv8nkt.36odEO$LfWk.4LOmvNCD7.DPOlZef55fCyCcTFrGmx1adDCiNReyn7qEmwXZTo77xsnkyR6sayqCSJWu.njOKgADMqac.::0:99999:7:::\n\nbin:*:19820:0:99999:7:::\n\ndaemon:*:19820:0:99999:7:::\n\nadm:*:19820:0:99999:7:::\n\nlp:*:19820:0:99999:7:::",
c:["/etc/passwd","/etc/shadow","/etc/group","/etc/profile"],
a:1,
explain:"head : 파일의 앞 부분부터 확인하는 명령어 head -10 file.txt를 하면 file의 앞 부분 10줄에 대한 내용을 출력"
},

{
id:23,
number:"16",
q:"다음에서 설명하는 리눅스 배포판으로 알맞은 것은?\n\n데비안 기반으로 만들어진 리눅스 배포판으로 다양한 해킹 도구를 내장하고 있어 정보보안에 대해 학습할 때 매우 유용하다.",
c:["BackTrack","Kali Linux","Scientific Linux","Vector Linux"],
a:1,
explain:"Back Track : 보안 테스트를 위해 만든 오픈 소스 리눅스 배포판나 해킹관련 정보가 많아 별명이 해킹머신으로 불림.(우분투 기반) Kali : Back track의 후속 배보판. 데비안 기반이며, 해킹도구, 해킹툴을 포함하여 해킹 교육용으로 많이 사용됩니다."
},

{
id:24,
number:"17",
q:"mkdir .fileA와 같이 디렉토리를 생성하면 그 결과는?",
c:["디렉토리가 생성되지 않으며 fileA라는 이름의 파일이 생성된다.","cd 명령어를 이용하여 .fileA 디렉토리로 이동할 수 없다.","ls 명령어에서 -a옵션을 이용하면 .fileA디렉토리를 찾을 수 있다.",".fileA 디렉토리 내에서는 특수한 형태의 파일만을 저장하고 이용할 수 있다."],
a:2,
explain:"mkdir은 디렉터리를 생성하는 명령어입니다. .fileA 라고 하는 디렉터리가 만들어진 것을 ls -a로 확인할 수 있으며, cd 명령어를 통해서 .fileA라는 디렉토리 안으로 이동할 수도 있습니다."
},

{
id:25,
number:"17-1",
q:"다음 중 디렉터리를 만들 때 사용하는 명령으로 알맞은 것은?",
c:["mkdir","mkdirectory","mkfs","mkfolder"],
a:0,
explain:"mkdir은 디렉터리를 생성하는 명령어입니다. mkfs는 파일시스템을 만들때 사용하는 명령어입니다."
},

{
id:26,
number:"18",
q:"사용 중인 시스템의 도메인 네임을 출력하기 위해 사용할 수 있는 명령어로 가장 알맞은 것은?",
c:["hostname","cat /etc/fstab","ping","ifconfig"],
a:0,
explain:"hostname 명령어는 현재 사용 중인 시스템의 도메인 네임을 출력해 주는 명령어입니다. 예)[root@localhost ~]hostname을 하면 localhost.localdomain 이라는 내용이 출력됩니다. /etc/fstab ←해당 파일에 등록해 놓으면 부팅할 때 마다 자동으로 마운트 됨. ping은 네트워크로 연결되는 대상과 연결이 정확하게 되어 있는지를 테스트 할 때 사용하는 네트워크 명령어입니다. 예로 ping www.ihd.or.kr를 하면 현재 사용하는 시스템과 ihd.or.kr 간의 연결 상태를 확인해 볼 수 있습니다. ifconfig는 현재 시스템의 네트워크 설정 상태등을 확인해 볼 수 있는 명령어입니다."
},

{
id:27,
number:"19",
q:"다음 중 설치와 관련된 장치 선택에서 특별한 저장 장치를 선택하는 디스크 유형으로 틀린 것은?",
c:["SCSI","iSCSI","FCoE","SAN"],
a:0,
explain:"기본 또는 특별한 저장소 장치를 선택할 수 있도록 해 줍니다. 기본 저장소 장치 기본 저장소 장치를 선택해 Red Hat Enterprise Linux를 다음 저장소 장치 중 하나에 설치하십시오: 로컬 시스템에 직접 연결된 하드드라이브나 SSD(solid state drive). 특별한 저장소 장치 특별한 저장소 장치를 다음 저장소 장치에 Red Hat Enterprise Linux를 설치하기 위해 지정하십시오: 저장소 영역 네트워크 (SAN) 직접 액세스 저장소 장치(DASD,Direct access storage device) 펌웨어 RAID 장치 멀티패스 장치 특별한 저장소 장치를 사용해 Internet Small Computer System Interface(iSCSI)와 FCoE(Fiber Channel over Ethernet) 연결을 사용할 수 있습니다. SCSI[Small Computer System Interface]는 스카시를 뜻하며, 하드디스크나 SSD를 연결해 주는 인터페이스입니다."
},

{
id:28,
number:"20",
q:"일반적으로 시스템 부팅에 필요한 파일이 있는 디렉토리는?",
c:["/root","/bin","/boot","/sbin"],
a:2,
explain:"/boot 리눅스 계열에서 OS 부팅에 사용되는 파일을 담는 폴더, GRUB[부트로더), lost+found [fsck등에서 발견된 결함이 있는 파일에 대한 정보를 보관] /root 이곳은 root 사용자만 사용이 가능합니다. 일반 사용자들의 출입이 엄격하게 금지되어 있는 공간입니다. /bin [Binary] (/bin/bash) 기본적인 파일처리 명령, 텍스트 처리 명령, 네트워크 처리 명령 등 여러 가지의 명령어들이 실행 파일의 형태로 저장되어 있습니다. 이 안에 있는 명령어들은 어떠한 경로에 있던지 실행되게 되어 있으므로 꼭 이 경로로 와서 실행할 필요는 없습니다. /sbin [System Binary] 파일 시스템 처리 명령, 네트워크 인터페이스 설정 명령, 시스템 초기화 명령, 커널 모듈의 관리 명령 등 시스템의 전반적인 관리 명령어들이 있는 디렉터리 입니다. 이 디렉터리 파일의 사용은 root 계정 에게만 허가되어 있습니다."
},

{
id:29,
number:"20-1",
q:"다음 중 부트로더인 GRUB  관련 파일들이 들어 있는 디렉터리로 알맞은 것은?",
c:["/usr","/etc","/opt","/boot"],
a:3,
explain:"/boot 리눅스 계열에서 OS 부팅에 사용되는 파일을 담는 폴더, GRUB[부트로더), lost+found [fsck등에서 발견된 결함이 있는 파일에 대한 정보를 보관] /usr[Universal System Resources] 시스템, 응용프로그램에서 필요한 파일들이 저장되어 있는 디렉터리입니다. 설치 할 때 하드디스크에서 가장 많은 용량을 지정해 주어야 하는 디렉터리 입니다. /opt [OPeraTion] Add-On (응용)소프트웨어 패키지가 설치됩니다. 레드햇 리눅스는 이 디렉터리를 구성하지 않습니다. 패키지 매니저가 설치와 삭제를 수행. /etc [Etcetera : 기타, 여러가지, 잡동사니] 시스템 설정 파일이 들어 있는 폴더 입니다. 사용자 정보를 가지고 있는 passwd (/etc/shadow에 저장됨), 그룹정의 파일인 group, 프린터 목록파일 printcap, 자동으로 마운트 되는 파일 시스템을 등록해 두는 파일 시스템 테이블 fstab, 각종 네트워크관련 파일과 기본적인 시스템 환경 결정 파일들이 있습니다."
},

{
id:30,
number:"21",
q:"다음(괄호) 안에 들어갈 명령어로 알맞은 것은?\n\n$ (     )kaituser ihduser root root",
c:["who","w","id","users"],
a:3,
explain:"who는 현재 시스템에 접속한 사용자를 확인하는 명령어이며, w는 현재 시스템에 접속한 사용자와 함께 서버 정보를 확인하는 명령어입니다. id는 현재 사용자의 실제 id와 유효 사용자 id, 그룹 id를 확인할 수 있는 명령어입니다. users는 시스템에 접속해 있는 사용자의 ID를 확인하는 명령어입니다."
},

{
id:31,
number:"22",
q:"다음 중 리눅스에서 패킷이 특정 호스트까지 전달되는 과정을 출력하는 명령으로 알맞은 것은?",
c:["route","tracert","traceroute","host"],
a:2,
explain:"윈도우즈에서는 tracert라는 명령어를 통해 목적지까지의 최적 경로를 찾아 줍니다. 리눅스에서는 traceroute를 이용하여 목적지까지의 최적 경로를 찾아 줍니다. route 명령어로 라우팅 테이블 추가 또는 제거(라우팅테이블 편집) 이러한 라우팅 테이블이 제대로 설정되어 있지 않으면 외부의 네트워크와 통신할 수 없습니다. (라우팅테이블을 확인할수 있는 명령어는 netstat -r등이 있습니다. host :도메인(호스트)명은 알고 있는데 ip주소를 모르거나 혹은 그 반대의 경우에 사용하는 명령어입니다."
},

{
id:32,
number:"23",
q:"GNU프로젝트와 관련이 없는 것은?",
c:["FSF(Free Software Foundation)","Richard Stallman","Linux","Windows 2000"],
a:3,
explain:"리눅스(Linux)는 리누스(Lunus)+유닉스(Unix)의 합성어 입니다.(유닉스를 모델로 하여 리눅스가 개발됨) 리누스 토발즈는 유닉스의 POSIX호환을 기반으로 하는 리눅스라는 커널(Kernel)을 개발하였고, “리차드 스톨만(Richard Stallman)” 이 주도하는 GNU 프로젝트에 참여하면서 수 많은 프로그래머들과 함께 현재의 보조프로그램과 응용 소프트웨어들을 만들어 현재의 리눅스가 되었습니다. “리차드스톨만”은 자유소프트웨어재단(Free Software Foundation, FSF)의 회장입니다.(프로그램의 변경 및 수정은 자유로워야 한다) GNU프로젝트는 각종 UNIX 상용 프로그램에 대항하여 수 많은 무료 공개 프로그램을 만들었습니다. 리차드스톨만은 HURD라는 커널을 만들었지만 많이 미흡한 상태였으며, 토발즈의 리눅스를 만나면서 현재의 리눅스 운영체제가 만들어지는 계기가 되었습니다. Windows 2000은 마이크로소프트의 윈도우즈 운영체제 중 하나입니다."
},

{
id:33,
number:"24",
q:"아래의 /etc/passwd파일에 대한 일반적인 설명으로 틀린 것은?\n\nlms:x:1000:1000::/home/lms:/bin/false",
c:["lms 계정의 패스워드는 x로 암호화되어 /etc/pass파일에 저장되어 있다.","lms 계정의 uid와 gid 각각 1000이다.","lms 계정의 홈 디렉토리는 /home/lms이다.","lms 계정은 이 시스템에 로그인할 수 없다."],
a:0,
explain:"문제에서 보면 2번째 필드는 암호(패스워드)에 대한 항목으로 x표시가 뜻하는 것은 암호화되어 별도로 /etc/shadow에 저장이 된 것을 의미합니다. 위의 그림은 /etc/passwd의 내용 위의 내용은 /etc/passwd의 내용 /sbin/nologin 로그인 불가능하고 메시지들은 반환됨. ssh는 사용불가능하며, ftp의 경우 사용이 가능합니다. /bin/false 시스템의 로그인은 불가능, ftp 서버 프로그램 같은 프로그램 사용도 불가능합니다. 셸이나 ssh와 같은 터널링(원격접속) 그리고 홈 디렉터리를 사용할 수 없음. /bin/bash bash 셸 파일을 이용한다는 의미이며, 보통 활성화된 계정을 뜻함."
},

{
id:34,
number:"25",
q:"파일 비교와 관련이 없는 명령어는?",
c:["gcc","cmp","comm","diff"],
a:0,
explain:"gcc는 컴파일에 사용되는 명령어입니다. cmp는 유사한 두 파일을 비교하여 처음으로 틀린 문자가 나타나는 위치만을 출력하는 명령어입니다. comm은 행 단위 파일 비교하는 명령어입니다. diff는 두 파일의 차이점을 비교하는 명령어입니다."
},

{
id:35,
number:"26",
q:"다음 설명으로 알맞은 것은?\n\n(   )은 TCP/IP 프로토콜을 사용하는 응용 프로그램으로 다른 호스트에 IP 데이터그램이 도착할 수 있는지를 검사하는 것을 의미한다. (   )을 수행하는 프로그램은 ICMP echo request라는 메시지를 원격 호스트로 보내 응답하는가를 기다린다. 즉 송신한 ICMP request를 받은 호스트가 동작 중이면 응답할 것이고 호스트가 동작하지 않으면 않을 것이기 때문이다. 이와 같이 ICMP echo reply가 돌아오는 지의 여부에 따라 원격 호스트가 동작 중인지 아닌 지를 검사할 수 있다.",
c:["login","route","ping","nslookup"],
a:2,
explain:"ICMP는 Internet Control Message Protocol로 주로 PING이나 PATHPING, Traceroute 등에서 사용합니다. nslookup은 도메인 네임 서버를 확인할 때 사용하는 명령어이며, route는 라우팅테이블을 편집할 수 있는 명령어이고, login은 말 그대로 시스템에 접속할 때 사용하는 인증을 위한 명령어입니다."
},

{
id:36,
number:"26-1",
q:"다음 중 tracerte 명령과 가장 관련이 깊은 프로토콜로 알맞은 것은?",
c:["TCp","UDP","ARP","ICMP"],
a:3,
explain:"ICMP는 Internet Control Message Protocol로 주로 PING이나 PATHPING, Traceroute 등에서 사용합니다."
},

{
id:37,
number:"27",
q:"다음 명령어의 실행 결과에 대한 설명으로 알맞은 것은?\n\n#cal",
c:["올해의 달력이 전부 출력된다.","오늘 날짜를 기준으로 속한 달이 출력된다.","연도, 월, 일, 시간 순으로 출력된다.","시간, 일, 월, 연도 순으로 출력된다."],
a:1,
explain:"cal 명령어는 달력을 출력하는 명령어입니다. 특별한 옵션 없이 cal 만 실행하면 해당 년도의 월이 출력됩니다. 만약 cal 2021를 하면 2021년도 달력이 출력되며, cal 10 2021를 하면 2021년의 10월 달력이 출력됩니다. 예로 cal 9 2022을 하면 2022년 9월의 달력을 볼 수 있습니다. 참고로 date명령어를 이용하면 현재의 년-월-일-시 순으로 확인이 가능합니다."
},

{
id:38,
number:"27-1",
q:"다음 중 달력 정보를 출력하는 명령으로 알맞은 것은?",
c:["date","cal","hwclock","time"],
a:1,
explain:"cal 명령어는 달력 정보를 출력하는 명령어입니다. 참고로 date명령어를 이용하면 현재의 년-월-일-시 순으로 확인이 가능하며, 리눅스 시스템에서는 소프트웨어 시간을 확인한다고 합니다. hwclock은 하드웨어 시간을 확인할 때 사용합니다. time은 프로그램의 실행 시간을 확인할 때 사용합니다."
},

{
id:39,
number:"28",
q:"다음은 특정 파일을 찾음과 동시에 삭제하는 과정이다. ( 괄호 ) 안에 들어갈 옵션으로 알맞은 것은?\n\n#find -name '*.txt' (     ) rm {} ＼;",
c:["-pruneclea","-run","-comm","-exec"],
a:3,
explain:"find [경로][-옵션][찾는파일명][action] 예) find txt 일반적으로 사용하는 옵션은 아래와 같습니다. -name : 이름으로 찾기 -user : 소유자로 찾기 -newer : 전, 후의 조건으로 찾기 -perm : 퍼미션(permission\"으로 찾기(+와 -를 사용) -size : 크기(용량)으로 찾기 -type : 파일 종류로 찾기(d는 디렉토리, f는 파일) action 종류 -exec 명령 {} \\; ← 검색된 파일에 명령을 실행한다. -ok 명령 {} \\; ← 사용자의 확인을 받아서 명령을 실행한다. -print ← 검색된 파일의 절대 경로명을 화면에 출력한다.(기본동작) -ls ← 검색 결과를 긴 목록형식으로 출력한다."
},

{
id:40,
number:"29",
q:"다음에서 설명하는 리눅스 배포판으로 알맞은 것은?\n\n레드햇 엔터프라이즈 리눅스의 소스 코드를 그대로 가져와 빌드해 내놓는 일종의 복제본(Clone)으로 비용 부담 없이 사용이 가능하고 자유롭게 배포 가능하다.",
c:["Fedora","Ubuntu","CentOS","Linux Mint"],
a:2,
explain:"CentOS (Community Enterprise Operation System) 레드햇 엔터프라이즈 버전에 대한 커스터마이징을 거친 배포판으로 2003년 12월에 시작하였으며, 국내 리눅스서버 쪽에서 많이 사용하고 있는 배포판입니다. 슬랙웨어계열 : Slax 또는 Slax OS,Vector Linux,DeLi Linux,Frugalware,Salix OS 레드햇 계열 : Redhat Enterprise Linux,CentOS,Fedora,AnNyung Linux(안녕),Oracle Enterprise Linux,타이젠 데비안계열 : 우분투, 민트, Kali Linux, knoppix, crunchBang Linux, Steam OS, Damn Small Linux, elementary OS, 기린, 하모니카 등 ***Knoppix: CD나 USB로 부팅하여 설치 없이 사용할 수 있는 라이브(Live) CD이며, 슬랙웨어 기반(과거에는 데비안 기반)으로 만들어졌습니다 맨드리바계열 : Open Mandriva, Mageia, PCLinuxOS 안드로이드계열 : Android, chrome OS, Remix OS, Polaris OS"
},

{
id:41,
number:"30",
q:"다음 중 shutdown 명령으로 예약된 작업을 취소할 때 사용하는 옵션으로 알맞은 것은?",
c:["-c","-r","-d","-x"],
a:0,
explain:"리눅스시스템의 종료는 shutdown이라는 명령어를 사용합니다. shutdown 시스템을 재시작하거나 전원을 종료하는 명령어이며, root권한자만 사용 가능합니다. shutdown [option] 시간 [경고메세지] -r : 시스템을 재시작 -P : 강제로 시스템 종료 (대문자) -h : 시스템을 종료 -c : 예약된 종료 명령을 취소. -k : 실제로 종료 명령을 수행하지 않고 종료된다는 메시지만 출력. +m : m분 후에 시스템을 종료(위의 다른 명령어들과 함께 사용됨) 이외에도 시스템을 종료하는 명령어는 reboot, halt, poweroff가 있습니다. 주의: 로그아웃이 아닌 시스템 종료라는 점을 명심"
},

{
id:42,
number:"30-1",
q:"shutdown명령어의 옵션에 대한 설명으로 틀린 것은?",
c:["-c : 예약된 shutdown 명령을 취소한다.","-h : shutdown 명령이 완료되면 시스템을 정지시킨다.","-f : shutdown 전에 수행중인 모든 프로세스에게 kill 시그널을 보낸다.","-r : shutdown 명령이 완료되면 시스템을 재부팅 한다."],
a:2,
explain:""
},

{
id:43,
number:"31",
q:"다음 ( 괄호 ) 안에 들어갈 옵션으로 알맞은 것은?\n\n[kaituser@www ~]$ ls (    )/home\ndrwxr-xr-x 6  root root  4096  Jan 5 11:15 /home",
c:["-l","-d","-ld","-lr"],
a:2,
explain:"ls -[옵션] ls -l ← 자세한 내용을 출력 (가장 많이 사용됨) ls -a ← a는 all을 뜻하며, 숨겨진 파일이나 디렉터리도 모두 출력 ls -d ← d는 디렉토리를 뜻하며 –d옵션을 사용하게 되면 디렉터리에 대한 정보만 출력 (ls –ld /디렉터리명 ← 특정 디렉터리의 퍼미션을 확인가능) ls –F ← 파일이 디렉토리인 경우, 파일이 실행 가능한 경우, 파일이 소켓인 경우,파일이 FIFO인 경우에 이름 뒤에 @를 추가 ls -s ← 파일 크기 순으로 정렬하여 출력(킬로바이트단위) ls -r ← 출력 결과를 알파벳 역순으로 정렬 (기본은 알파벳 순서로 정렬) ls –R ← 하위 디렉토리의 내용도 순차적으로 표시 ls -al ← 모든 파일과 폴더를 출력하고 자세한 내용까지 함께 출력 ([명령어 -옵션 옵션 옵션] 과 같이 여러 개의 옵션을 함께 사용 가능)"
},

{
id:44,
number:"32",
q:"다음 중 파일의 일부만을 출력하는 명령어로 틀린 것은?",
c:["head","more","tail","most"],
a:3,
explain:"head는 파일의 앞부분의 내용(행기준)을 출력 tail은 파일의 뒷 부분의 내용(행기준)을 출력 more는 파일의 내용이 많을 때 페이지 단위로 출력 most는 사용하지 않는 명령어입니다."
},

{
id:45,
number:"33",
q:"다음 설명에 해당하는 리눅스의 기술적인 특징으로 알맞은 것은\n\n프로그램에서 특정한 기능을 하는 루틴(Routine)들을 실행 파일 내부에 넣어두지 않고, 프로그램을 실행할 때 가져다 사용하므로 효율성이 아주 높다.",
c:["정적 라이브러리","동적 라이브러리","가상 메모리","계층적인 파일 구조"],
a:1,
explain:"정적 라이브러리는 쉽게 말해 특정 프로그램 실행 시 해당 프로그램에 라이브러리를 모두 포함시키는 것입니다. 동적 라이브러리는 프로그램 실행 시 필요한 부분만 그때 그때 가져다 쓴다는 것입니다. 가상메모리는 하드디스크의 일정 부분을 메모리의 역할로 전환하여 사용한다는 의미입니다. 계층적인 파일 구조는 리눅스의 기본적인 파일구조이며, 부모와 자식 관계와 같은 것을 말합니다."
},

{
id:46,
number:"34",
q:"특정 호스트를 찾기 위해 사용하는 명령어로 호스트가 속한 네임서버에 질의하는 네임서버 질의 명령어는?",
c:["ifconfig","dig","netstat","hostname"],
a:1,
explain:"② dig (Domain Information Groper) 네임서버에 직접 질의(Query)를 보내 도메인 이름에 대한 IP 주소나 MX 레코드 등 상세한 DNS 정보를 찾아내는 대표적인 명령어입니다. ifconfig: 현재 시스템의 네트워크 인터페이스 설정(IP 주소, 서브넷 마스크 등)을 확인하거나 변경하는 명령어입니다. netstat: 네트워크 연결 상태, 라우팅 테이블, 인터페이스 통계 등 네트워크 접속 현황을 확인하는 명령어입니다. hostname: 현재 사용 중인 시스템의 이름을 확인하거나 설정하는 명령어입니다."
},

{
id:47,
number:"35",
q:"다음 중 데비안 계열 리눅스에 속하는 배포판으로 틀린 것은?",
c:["Salix OS","elementary OS","Kali Linux","Knoppix"],
a:0,
explain:"슬랙웨어계열 : Slax 또는 Slax OS,Vector Linux,DeLi Linux,Frugalware,Salix OS 레드햇 계열 : Redhat Enterprise Linux,CentOS,Fedora,AnNyung Linux(안녕),Oracle Enterprise Linux,타이젠 데비안계열 : 우분투, 민트, Kali Linux, knoppix, crunchBang Linux, Steam OS, Damn Small Linux, elementary OS, 기린, 하모니카 등 ***Knoppix: CD나 USB로 부팅하여 설치 없이 사용할 수 있는 라이브(Live) CD이며, 슬랙웨어 기반(과거에는 데비안 기반)으로 만들어졌습니다 맨드리바계열 : Open Mandriva, Mageia, PCLinuxOS 안드로이드계열 : Android, chrome OS, Remix OS, Polaris OS"
},

{
id:48,
number:"35-1",
q:"다음 중 데비안 계열 리눅스에 속하는 배포판은?",
c:["kali Linux","Scientific Linux","Vector Linux","Mandriva Linux"],
a:0,
explain:"슬랙웨어계열 : Slax 또는 Slax OS,Vector Linux,DeLi Linux,Frugalware,Salix OS 레드햇 계열 : Redhat Enterprise Linux,CentOS,Fedora,AnNyung Linux(안녕),Oracle Enterprise Linux,타이젠 데비안계열 : 우분투, 민트, Kali Linux, knoppix, crunchBang Linux, Steam OS, Damn Small Linux, elementary OS, 기린, 하모니카 등 ***Knoppix: CD나 USB로 부팅하여 설치 없이 사용할 수 있는 라이브(Live) CD이며, 슬랙웨어 기반(과거에는 데비안 기반)으로 만들어졌습니다 맨드리바계열 : Open Mandriva, Mageia, PCLinuxOS 안드로이드계열 : Android, chrome OS, Remix OS, Polaris OS"
},

{
id:49,
number:"36",
q:"root 사용자가 사용자 choi의 비밀번호를 변경하는데 사용하는 명령어는?",
c:["info choi","passwd choi","vi /etc/passwd","change password"],
a:1,
explain:"root 관리자 계정으로 일반사용자 choi의 패스워드를 변경하고자 한다면 passwd choi를 하면 됩니다. 그러면 아래로 새로운 패스워드를 입력하라는 내용이 실행됩니다."
},

{
id:50,
number:"37",
q:"다음 중 ihduser의 계정 만기일을 ‘2020-12-31“로 설정할 때 알맞은 것은?",
c:["usermod -e 2020-12-31 ihduser","usermod -E 2020-12-31 ihduser","usermod -i 2020-12-31 ihduser","usermod -I 2020-12-31 ihduser"],
a:0,
explain:"usermod를 이용하여 계정의 정보를 수정할 수 있습니다. usermod [옵션] [계정이름] -c : 계정에 대한 설명을 지정 ← 설정된 내용은 /etc/passwd에서 확인 가능 -d : 계정의 홈 디렉터리 변경 ← 설정된 내용은 /etc/passwd 에서 확인 가능 -m : 사용자의 홈 디렉터리 변경 시 파일과 디렉터리도 함께 옮겨 줍니다. 위의 -d 옵션과 함께 사용해야 효과적입니다. -e : 계정의 종료일을 지정 ← 설정된 내용은 /etc/shadow에서 확인 가능 -g : 계정의 GID(그룹)를 지정 -G : 계정의 보조 그룹을 지정 -u : 계정의 UID를 지정 -s : 계정의 로그인 셸 지정 ← usermod -s /bin/bash ihd1 ( ihd1의 로그인 셸을 /bin/bash로 변경) -l : 사용자 계정명 변경 ← usermod -l [변경 하고자 하는 계정명] [현재 사용 계정명] 과 같이 사용 (소문자L) -f : 패스워드 만기일이 지난 후 패스워드 잠금을 설정할 유예기간을 지정합니다."
},

{
id:51,
number:"38",
q:"다음은 원격지 타임 서버를 통해 시스템의 시간을 설정하는 과정이다. ( 괄호 ) 안에 들어갈 옵션으로 알맞은 것은?",
c:["-s","-t","-e","-p"],
a:0,
explain:"rdate는 remote date로 원격지의 타임서버에서 시간 정보를 가져와 로컬 시스템의 시간과 동기화 시켜주는 명령어입니다. rdate [옵션] [타임서버 주소] -4 : IPv4만 사용 -6 : IPv6만 사용 -o num : 지정한 포트(num)으로 연결 -p : 호스트의 정보만 출력하고 설정은 안 함 -s : 설정만 하고 내용은 출력 안 함 -u : TCP 대신 UDP 사용 -v : 상세한 정보 출력"
},

{
id:52,
number:"38-1",
q:"다음 중 원격지 타임서버(NTP)서버를 이용해 시스템 시간을 설정할 때 사용하는 명령으로 알맞은 것은?",
c:["date","rdate","stty","time"],
a:1,
explain:"rdate는 remote date로 원격지의 타임서버에서 시간 정보를 가져와 로컬 시스템의 시간과 동기화 시켜주는 명령어입니다."
},

{
id:53,
number:"39",
q:"리눅스 설치 시에 나타나는 파일시스템 유형 중 마이크로소프트사의 윈도우와 관련 있는 유형으로 알맞은 것은?",
c:["ext2","ext4","vfat","swap"],
a:2,
explain:"리눅스시스템에서 지원되는 파일시스템은 ext, ext2, ext3, ext4, swap, xfs, iso9660, hpfs, ufs등이 있습니다. 저널링 파일시스템 : ext3, ext4, JFS, XFS, ReiserFS 사용목적 : 데이터의 복구가 용이하고 복구될 확률이 높음. vfat는 긴 이름의 디렉토리를 지원하는 타입으로 윈도우즈 타입의 파일시스템입니다. 또한 NTFS나 FAT 같은 파일시스템을 윈도우즈에서는 사용합니다. 참고:리눅스에서 지원하는 네트워크 파일시스템 유형 : SMB, NFS, CIFS"
},

{
id:54,
number:"40",
q:"다음 ( 괄호 ) 안에 들어갈 명령으로 알맞은 것은?\n\n# (    ) find /-name\n'*.txt' 2>/dev/null > list\nreal 0m23.776s\nuser 0m0.283s\nsys 0m1.603s",
c:[
"set",
"time",
"date",
"rdate"
],
a:1,
explain:"time find /-name '*.txt' 2>/dev/null > list을 실행하면, real, user, sys 등의 결과와 시간 정보가 출력됩니다. user는 사용자 영역에서 실행된 시간, sys는 커널 영역에서 실행된 시간이며, real은 실제 걸린 시간을 의미합니다."
},

{
id:55,
number:"41",
q:"리눅스 배포판을 구성하고 있는 것으로 틀린 것은?",
c:["셸(Shell)","GNU 표준 유틸리티","리눅스 커널","허드(Hurd)"],
a:3,
explain:"리눅스(Linux)는 리누스(Lunus)+유닉스(Unix)의 합성어 입니다.(유닉스를 모델로 하여 리눅스가 개발됨) 리누스 토발즈는 유닉스의 POSIX호환을 기반으로 하는 리눅스라는 커널(Kernel)을 개발하였고, “리차드 스톨만(Richard Stallman)” 이 주도하는 GNU 프로젝트에 참여하면서 수 많은 프로그래머들과 함께 현재의 보조프로그램과 응용 소프트웨어들을 만들어 현재의 리눅스가 되었습니다. “리차드스톨만”은 자유소프트웨어재단(Free Software Foundation, FSF)의 회장입니다.(프로그램의 변경 및 수정은 자유로워야 한다) GNU프로젝트는 각종 UNIX 상용 프로그램에 대항하여 수 많은 무료 공개 프로그램을 만들었습니다. 리차드스톨만은 HURD라는 커널을 만들었지만 많이 미흡한 상태였으며, 토발즈의 리눅스를 만나면서 현재의 리눅스 운영체제가 만들어지는 계기가 되었습니다. HURD가 이후에 리눅스 커널이 됩니다."
},

{
id:56,
number:"42",
q:"다음 중 최근에 추가한 파일이나 디렉터리를 locate 명령으로 찾지 못할 때 실행하는 명령으로 알맞은 것은?",
c:["update","locatedb","updatedb","search"],
a:2,
explain:"찾기 명령어의 대명사는 find입니다. 그렇지만 find는 너무 세세하게 찾기 때문에 시간이 오래 걸리는 문제가 있습니다. 그래서 이러한 문제를 해결하고자 locate라는 명령어를 많이 사용합니다. locate라는 명령어가 find보다 빠르게 찾는 이유는 locate 명령어 사용 전에 sudo updatedb 명령어로 DB파일을 만들어 놓기 때문입니다. 하지만 DB파일의 생성이후 새롭게 문제의 지문처럼 파일이나 디렉터리 추가하였다면 다시 updatedb를 해 주셔야만 locate 명령어 실행시 추가한 파일이나 디렉터리가 확인이 될 것입니다."
},

{
id:57,
number:"42-1",
q:"크론 데몬(cron deamon)에 의해 갱신된 데이터베이스를 바탕으로 파일의 빠른 검색을 가능하게 하는 명령어는?",
c:["locate","grep","find","search"],
a:0,
explain:"패턴에 맞는 파일을 찾고자 할 때는 주로 locate명령어를 사용합니다. locate라는 명령어가 find보다 빠르게 찾는 이유는 locate 명령어 사용 전에 sudo updatedb 명령어로 DB파일을 만들어 놓기 때문입니다."
},

{
id:58,
number:"43",
q:"현재 시스템에 S-ATA 타입 디스크를 장착하여 사용 중이다. USB 메모리를 시스템에 연결했을 때 인식되는 장치 파일명으로 알맞은 것은?",
c:["/dev/hda","/dev/hdb","/dev/sda","/dev/sdb"],
a:3,
explain:"디스크 타입은 SATA, IDE정도로 구분이 됩니다. SATA방식으로 디스크를 연결하게 되면 sda, sdb, sdc와 같은 형태로 보여집니다. IDE방식으로 디스크를 연결하면 had, hdb, hdc와 같은 형태로 보여지구요. 여기서 끝에 a,b,c와 같은 알파벳은 디스크의 숫자를 의미합니다. 한 개면 a, 두 개면 b, 세 개면 c로 나타납니다. 그러면 문제에서 S-ATA 타입 디스크를 장착하여 사용중이고 여기에 USB메모리를 추가하였다고 하니 sdb로 usb메모리는 표시가 될 것 같습니다."
},

{
id:59,
number:"44",
q:"다음 중 cut 명령으로 필드 구분자는 ‘:’으로 해서 /etc/passwd의 첫 번째의 및 세 번째 필드 출력하는 방법으로 알맞은 것은?",
c:["cut -f: -d 1,3 /etc/passwd","cut -d: -f 1,3 /etc/passwd","cut -f: -d 1-3 /etc/passwd","cut -d: -f 1-3 /etc/passwd"],
a:1,
explain:"cut이라는 명령어는 파일(내용)에서 원하는 부분을 잘라 출력합니다. cut [option] [file] -c [문자위치] : 잘라낼 곳의 글자 위치를 지정, 콤마나 하이픈을 사용하여 범위를 정할 수도 있으며, 이런 표현들을 혼합하여 사용할 수도 있습니다. 예)lms:x:500:500::/home/lms:/bin/false에서 cut -c 1,3을 하면 결과가 l과 s가 출력됩니다. 그럼 cut -c 1-3을 하면 결과는 lms가 출력이 됩니다. -f [필드] : 잘라낼 필드를 정합니다. -d [구분자] : 필드를 구분하는 문자를 지정, 기본은 탭 문자입니다. 예) lms:x:500:500::/home/lms:/bin/false에서 cut -d':' -f3을 하게 되면 ‘:’ 콜론을 기준으로 세 번째의 블록의 값을 잘라낸다는 의미이므로 결과 값은 500(앞부분)이 될 것 같습니다. 참고로 -d옵션만으로는 사용이 안되며 보통 -f옵션과 함께 사용이 됩니다. 자 그럼 문제에서 ‘-’ (하이픈)은 지정하는 곳부터 지정이 끝나는 부분까지 모두를 출력하는 것이고 ','는 지문에서처럼 첫 번째 및 세 번째 필드를 출력한다고 하였으니 ','을 사용할 것으로 보입니다. 또한 지문에서 필드 구분자는 ‘:’ 이라고 하였으니 -d':' 또는 -d: 으로 표현할 수 있을 것 같습니다. 결과적으로 cut -d: -f 1,3 /etc/passwd를 실행하면 되며, 첫 번째 필드인 lms와 세 번째 피드인 500이 출력됩니다."
},

{
id:60,
number:"45",
q:"다음 ( 괄호 ) 안에 들어갈 명령으로 알맞은 것은?\n\n#(     )/usr/local/share/man:/usr/share/man/overrides:/usr/share/man\n",
c:["echo $PATH","whereis","manpath","whatis"],
a:2,
explain:"echo $PATH를 하였을 때 PATH 환경변수로 지정된 경로를 나타내 주고 있습니다. /usr/bin:/bin:/usr/sbin:/usr/local/bin:/usr/x11/bin 그런데 문제에서 보기로 제시된 내용은 조금 다른 특징이 있습니다. /usr/local/share/man:/usr/share/man/overrides:/usr/share/man 뒤에 man이 붙어 있는 것들이 특징입니다. 이는 manpath의 결과물로 매뉴얼 파일은 각 명령어들에 대한 도움말, 사용법등을 확인할 수 있기 때문에 중요한 파일이고 이 중요한 파일의 위치를 확인할 때는 manpath를 사용하여 확인합니다. whereis 명령어를 사용하면 바이너리 파일의 위치뿐만 아니라 소스, 매뉴얼의 위치도 알 수 있습니다. whatis 명령어의 설명을 간략하게 보여주는 명령어입니다. 위의 두 명령어는 명령어 뒤에 대상이 나와야 합니다. 예)whereis ls"
},

{
id:61,
number:"46",
q:"다음 중 일정시간동안 작업을 하지 않는 사용자를 강제적으로 로그아웃 되도록 설정할 때 사용하는 환경변수로 알맞은 것은?",
c:["LOGOUT","EXIT","TMOUT","SESSION"],
a:2,
explain:"로그인 후에 일정시간 동안 동작이 감지되지 않으면 TMOUT(타임아웃)이라는 환경변수를 사용하여 로그아웃 시킬 수 있습니다. 단위는 초 단위를 이용합니다. (0이면 무한대 종료하지 않겠다는 의미)"
},

{
id:62,
number:"47",
q:"재부팅 했을 때 호출되는 런레벨 값을 확인하려고 한다. 다음 중 관련 정보를 담고 있는 파일로 알맞은 것은?",
c:["/boot/grub/grub.conf","/etc/runlevels","/etc/inittab","/boot/runlevels"],
a:2,
explain:"부팅 중 변경을 희망할 경우에는 init명령을 이용하여 변경합니다. 사용법 : init [RunLevel 숫자] 만약 기본 설정이 “다중 사용자 그래픽 모드”로 되어 있는 상태에서 다른 런레벨로 일시 변경할 수 있습니다., init 0 = 시스템을 종료합니다. init 3 = 다중 사용자 텍스트 모드로 전환합니다. init 6 = 시스템을 재 부팅합니다. CentOS7에서는 아래와 같이 런레벨 3과 5를 확인할 수 있습니다. multi-user.target: analogous to runlevel 3 graphical.target: analogous to runlevel 5"
},

{
id:63,
number:"48",
q:"GRUB 부트 메뉴에서 커널과 관련된 매개변수(parameter)를 추가하려고 할 때 가장 손쉬운 방법으로 알맞은 것은?",
c:["[a]","[b]","[c]","[e]"],
a:0,
explain:"GRUB의 멀티부트 메뉴 화면에서 [a], [c], [e] 키를 누르면 각각의 모드로 진입 할 수 있습니다. [a]는 kernel의 파라미터를 추가할 수 있게 하는 모드입니다. [e]는 멀티부트 메뉴의 리스트 항목을 직접 편집 할 수 있게 해주는 모드입니다. [c]는 상호대화식 모드입니다."
},

{
id:64,
number:"49",
q:"다음 중 특정 사용자로부터 전달되는 메시지를 거부할 때 사용하는 명령으로 알맞은 것은?",
c:["talk","mesg","wall","write"],
a:1,
explain:"talk 명령어는 동일한 시스템 이외에도 원격지에 있는 사용자와도 통신이 가능합니다. write 명령어는 특정 사용자에게 메시지를 보낼때 사용합니다. wall 명령어는 동일 시스템에 있는 모든 사용자에게 메시지를 보냅니다. mesg 명령어는 메시지 받기를 허용 또는 거부 할 수 있습니다. 하지만 root관리자의 메시지는 거부를 해도 메시지 내용이 보입니다. 사용방법은 아래와 같습니다. # mesg : 현재 상태 확인 # mesg y : 허용 # mesg n : 거부"
},

{
id:65,
number:"50",
q:"파일 또는 디렉토리와 관련된 명령으로 거리가 먼 것은?",
c:["ls","cp","ps","cat"],
a:2,
explain:"ls명령어는 현재 위치에 있는 파일과 디렉터리의 목록 정보로 확인해 줍니다. cp는 copy로 파일과 디렉터리를 복사할 수 있는 명령어입니다. cat은 파일과 디렉터리의 내용을 확인할 때 사용하는 명령어입니다. ps는 프로세스 정보를 확인하는 명령어입니다."
},

{
id:66,
number:"51",
q:"다음과 같은 형식이 저장되어 있는 파일로 알맞은 것은?admin:X:1001:kaituser",
c:["/etc/passwd","/etc/shadow","/etc/group","/etc/gshadow"],
a:2,
explain:"admin:X:1001:kaituser에서 확인해 볼 수 있는 것은 아래와 같습니다. 그룹이름은 admin이며, X는 비밀번호가 2중으로 암호화 되었다는 것, 그리고 1001는 GID값이 1001라는 것이며, admin이라는 그룹에 소속된 사용자는 kaituser라는 것입니다. /etc/shadow와 /etc/gshadow의 특징은 암호부분이 아래와 같이 알 수 없는 표시로 암호화 되어 있다는 것입니다. admin:$1$KpIXVVkV$mZ4gDjTQXj2.Uk9op5UB0/:1001:kaituser"
},

{
id:67,
number:"51-1",
q:"다음은 /etc/group 파일 내용 중 일부이다. 이에 대한 설명으로 틀린 것은?\n\nihd:21:kaituser,exam,linuxman",
c:["그룹의 이름은 ihd이다.","그룹의 멤버는 kaituser,exam,linuxman이다.","그룹 관리자는 kaituser이다.","그룹의 ID(GID)는 21이다."],
a:2,
explain:"/etc/group 파일의 내용은 “그룹명:GID:그룹에 포함된 계정들”입니다."
},

{
id:68,
number:"52",
q:"다음 중 유닉스(UNIX) 운영체제를 개발한 인물로 알맞은 것은?",
c:["리누스 토발스","리처드 스톨만","앤드루 스튜어트 타넨바움","켄 톰슨"],
a:3,
explain:"유닉스(Unix)는 교육 및 연구 기관에서 즐겨 사용되는 범용 다중 사용자 방식의 시분할 운영 체제이며, 1970년대 초반 벨 연구소 직원인 켄 톰슨, 데니스 리치 등이 처음 개발하였습니다. 이후 대부분의 운영체제의 모태가 됩니다."
},

{
id:69,
number:"53",
q:"다음 중 1982년 6월의 달력 정보를 출력하는 명령으로 알맞은 것은?",
c:["date 1982 6","date 6 1982","cal 1982 6","cal 6 1982"],
a:3,
explain:"cal 명령어는 달력을 출력하는 명령어입니다. 특별한 옵션 없이 cal 만 실행하면 해당 년도의 월이 출력됩니다. 만약 cal 1982를 하면 1982년도 달력이 출력되며, cal 6 1982를 하면 1982년의 6월 달력이 출력됩니다. 예로 cal 9 2022을 하면 2022년 9월의 달력을 볼 수 있습니다. 참고로 date명령어를 이용하면 현재의 년-월-일-시 순으로 확인이 가능합니다."
},

{
id:70,
number:"54",
q:"다음 중 주 파티션에 부여될 수 있는 최대 파티션 번호 값으로 알맞은 것은?",
c:["1","2","4","5"],
a:2,
explain:"리눅스에는 세 가지 종류의 파티션이 있습니다. - Primary Partition (주 영역 파티션 또는 주 파티션이라고 부름) : 1개~4개까지 생성가능 - Extended Partition (확장 영역 파티션) : 1개 ~4개까지 생성가능 Logical Partition (논리 영역 파티션) ** 주 파티션은 최대 4개까지 생성가능 ** 확장 파티션을 논리 파티션으로 만들어 주어야 사용이 가능함. (논리파티션은 12개까지 생성가능)"
},

{
id:71,
number:"55",
q:"Bash쉘(Shell)에서 설정되어 있는 PATH 환경변수에 /usr/local/bin 이라는 새로운 값을 추가하기 위한 명령으로 알맞은 것은?",
c:["export PATH=/usr/local/bin","path=/usr/local/bin","export PATH=$PATH:/usr/local/bin","path=$PATH:/usr/local/bin"],
a:2,
explain:"PATH 경로를 확인, 추가 하는 방법 설정된 PATH를 확인하는 방법 - # echo $PATH 또는 # export $PATH 2가지 방법이 주로 사용됩니다. PATH를 추가하는 방법(대소문자 구분) PATH=[$PATH]:[환경변수값] 또는 export PATH=$PATH:[환경변수값] 예) PATH=$PATH:/usr/local/bin 예) export PATH=$PATH:/usr/local/bin - 변수명(PATH)와 환경변수값 사이는 : (콜론)으로 구분합니다. 참고로 [MSDOS 즉 윈도우즈는 ; (세미콜론)으로 구분] 예로 PATH를 여러 개 등록 시 :home:home/kkk 와 같이 세미콜론으로 구분하여 등록합니다. - bash에서 설정되는 환경변수는 변수명 앞에 $을 앞에 붙여 주어야 합니다. [MSDOS 즉 윈도우즈는 변수명 앞과 뒤에 %를 사용] - 보통 PATH 환경변수는 로그인시 자동 실행되는 profile에 저장하지 않으면 로그아웃되면 초기화가 되어 사라집니다."
},

{
id:72,
number:"56",
q:"다음 중 나머지 셋과 결과가 다른 것은?",
c:["shutdown -h now","halt","init 0","reboot"],
a:3,
explain:"shutdown -h now와 halt, init 0은 즉시 시스템을 종료하는 명령업니다. shutdow은 종료 명령어이며, -h now를 하게 되면 즉시 종료를 진행한다는 의미입니다. /etc/rc.d/init.d/ halt : halt는 중지를 뜻합니다. 시스템이 런레벨(runlevel)0 또는 런레벨 6으로 실행이 될 때에 init 프로세스에 의해 실행되는 스크립트로서 현재 시스템에 실행된 모든 프로세스를 죽이고 모든 파일시스템의 마운트를 해제한 후에 시스템을 종료시키거나 재 부팅을 합니다. init 0을 하게 되면 런레벨 0을 실행한다는 의미이며, 0을 종료를 의미합니다. reboot는 종료했다가 다시 실행하라는 의미입니다."
},

{
id:73,
number:"56-1",
q:"다음 중 시스템을 종료하는 명령으로 틀린 것은?",
c:["shutdown -h now","halt","init 6","poweroff"],
a:2,
explain:"shutdown -h now와 halt, init 0, poweroff는 즉시 시스템을 종료하는 명령어입니다. reboot와 init 6 그리고 shutdown -r 옵션을 사용하면 재부팅을 한다는 의미입니다."
},

{
id:74,
number:"57",
q:"다음 명령에 대한 설명으로 맞는 것은?\n\ngroupadd -g 1001 ihd",
c:["ihd라는 파일을 그룹에 추가한다.","ihd라는 그룹을 생성한다.","ihd파일을 1001이라는 그룹에 추가한다.","ihd라는 그룹을 1001 그룹에 추가한다."],
a:1,
explain:"group + add 즉 그룹을 추가한다는 명령어이며, -g즉 소문자 g는 GID를 뜻합니다. 특정 GID를 별도로 지정하여 그룹을 만들고 싶다면 groupadd -g 1001 ihd라고 하면 GID값이 1001인 ihd 그룹이 생성됩니다."
},

{
id:75,
number:"58",
q:"다음과 같은 형식이 저장되어 파일로 알맞은 것은\n\nadmin:!:kaituser",
c:["/etc/passwd","/etc/shadow","/etc/group","/etc/gshadow"],
a:3,
explain:"/etc/passwd는 7개필드 root:x:0:0:root:/root:/bin/bash /etc/shadow는 9개 필드 root:$1$TErQdm91$ztAY7XUjU1dVRu2WelY22/:17360:0:99999:7::: /etc/group은 4개필드 bin:x:1:root,bin,daemon /etc/gshadow는 3~4개 필드 admin:$1$KpIXVVkV$mZ4gDjTQXj2.Uk9op5UB0/:505:kaituser 또는 admin:!:kaituser과 같이 표현됩니다. 힌트가 될 부분은 중간의 ! (느낌표)입니다."
},

{
id:76,
number:"59",
q:"파티션에 대한 설명으로 틀린 것은?",
c:["하나의 물리적 디스크에는 4개의 Primary 파티션으로 분할이 가능하다.","파티션은 실린더를 기준으로 나뉘어 진다.","1개의 Extended 파티션은 6개의 Primary 파티션으로 분할이 가능하다.","하나의 물리적 디스크에 12개 이상의 파티션 생성도 가능하다."],
a:2,
explain:"- 교재 136 ~ 137 참조 파티션(Partition): 하나의 물리적인 공간을 여러 개의 논리적인 디스크로 나누는 것을 말함. 파티션의 종류: 주파티션(Praimary)와 확장파티션(Extended), 논리파티션(Logical)으로 나뉨. -주 파티션 : 디스크 하나당 주 파티션은 최대 4개까지 생성 가능. 주로 운영체제를 설치 하는 곳을 ( / ) 루트 파티션이라고도 함. 운영체제 설치 시 최소한 설치되어야 하는 파티션은 루트( / )파티션과 swap(스왑)파티션입니다. 주파티션 중 하나는 확장파티션으로 나눌 수 있으며, 확장파티션은 최대 12개까지 논리파티션을 만들어 사용할 수 있습니다. 스왑(swap)파티션은 물리적인 메모리의 부족현상을 대비하기 위해 설정합니다. (swap의 ID값은 82, 보통 데이터 파티션의 ID값은 83) 주 파티션 한 개를 확장 파티션으로 나눌 수 있습니다. -확장파티션과 논리파티션 : 확장 파티션은 논리파티션으로 최대 12개까지 생성 가능 (확장파티션은 논리파티션에 대한 정보를 저장),(논리파티션은 주로 데이터를 저장) 쉽게 말해 확장파티션에 직접 데이터를 저장할 수는 없다는 말이며, 확장파티션을 나눠준 후에 다시 논리파티션으로 나눠 주어야 D드라이브, E드라이브 같이 드라이브문자를 할당해 사용할 수 있다는 말이 됩니다. 파티션을 나눌 때 최적의 성능을 고려해 4개에 대한 파티션 배분을 권장하고 있습니다. /, swap, /usr, /home, /var ← 루트 ( / )를 포함하면 총 5개 fdisk를 이용해 파티션을 나눌때는 “실린더”가 기준이 됩니다."
},

{
id:77,
number:"59-1",
q:"다음 중 파티션에 대한 설명으로 틀린 것은?",
c:["운영체제에서 사용하도록 논리적으로 나누어진 하드디스크의 각 구역을 말한다.","Primary, extend, logical로 구분할 수 있다.","하나의 하드디스크에 최대 세 개의 primary 파티션을 만들 수 있다.","extend 파티션 내에 여러 개의 logical 파티션을 만들 수 있다."],
a:2,
explain:"- 교재 136 ~ 137 참조 파티션(Partition): 하나의 물리적인 공간을 여러 개의 논리적인 디스크로 나누는 것을 말함. 파티션의 종류: 주파티션(Praimary)와 확장파티션(Extended), 논리파티션(Logical)으로 나뉨. -주 파티션 : 디스크 하나당 주 파티션은 최대 4개까지 생성 가능. 주로 운영체제를 설치 하는 곳을 ( / ) 루트 파티션이라고도 함. 운영체제 설치 시 최소한 설치되어야 하는 파티션은 루트( / )파티션과 swap(스왑)파티션입니다. 주파티션 중 하나는 확장파티션으로 나눌 수 있으며, 확장파티션은 최대 12개까지 논리파티션을 만들어 사용할 수 있습니다. 스왑(swap)파티션은 물리적인 메모리의 부족현상을 대비하기 위해 설정합니다. (swap의 ID값은 82, 보통 데이터 파티션의 ID값은 83) 주 파티션 한 개를 확장 파티션으로 나눌 수 있습니다. -확장파티션과 논리파티션 : 확장 파티션은 논리파티션으로 최대 12개까지 생성 가능 (확장파티션은 논리파티션에 대한 정보를 저장),(논리파티션은 주로 데이터를 저장) 쉽게 말해 확장파티션에 직접 데이터를 저장할 수는 없다는 말이며, 확장파티션을 나눠준 후에 다시 논리파티션으로 나눠 주어야 D드라이브, E드라이브 같이 드라이브문자를 할당해 사용할 수 있다는 말이 됩니다. 파티션을 나눌 때 최적의 성능을 고려해 4개에 대한 파티션 배분을 권장하고 있습니다. /, swap, /usr, /home, /var ← 루트 ( / )를 포함하면 총 5개 fdisk를 이용해 파티션을 나눌때는 “실린더”가 기준이 됩니다."
},

{
id:78,
number:"60",
q:"다음 중 현재 사용 중인 가상 콘솔창 정보를 확인하는 명령으로 알맞은 것은?",
c:["cal","tty","stty","cls"],
a:1,
explain:"cal은 calendar의 줄임말입니다. 달력, 일정표 등으로 해석됩니다. tty는 TeleTYpewrite로 한 번에 한 개의 문자를 보내는 방식을 의미하기도 합니다. (주로 터미널이나 콘솔을 의미) tty는 아래와 같이 현재 사용 중인 터미널의 파일명(이름)을 보여줍니다. #tty /dev/pts/0 pts/0은 Pseudo Terminal Slave를 말하며, pseudo는 가상이라는 의미로 가상콘솔을 뜻합니다. 주로 tty0, tty1, tty2와 같이 표현합니다. 이러한 가상 콘솔은 6개가 있으며, 7번째는 x-윈도우를 뜻합니다. 이때는 tty/n 으로 표현하지 않고 pts/n으로 표현합니다. 현재 사용중인 터미널 이외에 추가로 다른 터미널을 사용하고자 할 때는 ALT+F2 로 사용할 수 있습니다. (ctrl+alt+f1 ~ f6까지는 가상콘솔이며, → tty1(f1선택 시), tty2(f2선택 시)과 같이 표현됨, ctrl+alt+f7은 x-window이며, pst/1과 같이 표현됨) stty(short for Set TeleTYpe)는 현재 사용하고 있는 가상터미널의 사용정보를 확인할 수도 있고 정보를 변경할 수도 있습니다. #stty speed 38400 baud; line = 0; eol = M-＾?; eol2 = M-＾?; swtch = M-＾?; ixany iutf8 **speed : 터미널의 속도를 표시 **baud : 정보 전송 속도단위 **eol : 한 행의 끝 **eol 2 : 한 행을 마치기 위한 별도의 문자 **swtch : 다른 쉘 계층으로 스위칭 **ixany : 어떤 문자든 출력을 다시 시작할 수 있게 허용한다. cls는 윈도우즈 환경(DOS)에서 사용하는 화면 지우기 명령어입니다. 리눅스 시스템에서는 clear를 사용해야만 됩니다."
},

{
id:79,
number:"61",
q:"다음 중 네트워크상에서 사용자 인증에 사용하는 시스템으로 틀린 것은?",
c:["kerberos","NFS","LDAP","NIS"],
a:1,
explain:"NFS (Network File System) 네트워크상에서 원격 시스템의 파일 시스템을 로컬 시스템에 공유하고 마운트하기 위한 프로토콜 및 시스템입니다. 사용자 인증과는 직접적인 관계가 없습니다. kerberos 분산 컴퓨팅 환경에서 대칭키 암호를 이용해서 사용자 인증을 제공하는 중앙 집중형 인증 방식입니다. 1980년대 중반 Sun Microsystems에서 NFS와 NIS프로토콜을 발표(개발)하였습니다. NIS(Network Information Service)는 중요한 시스템 데이터베이스 파일들을 네트워크를 통하여 공유함으로써 관리자와 사용자들에게 일관성 있는 시스템 환경을 제공합니다. LDAP(Lightweight Directory Access Protocol) 가벼운(간단한) 디렉터리 액세스 프로토콜로 TCP/IP 위에서 디렉터리 서비스를 조회하고 수정하는 응용 프로토콜을 말합니다. 디렉터리는 논리, 계급 방식 속에서 조직화된, 비슷한 특성을 가진 객체들의 모임이라고 생각하시면 됩니다."
},

{
id:80,
number:"62",
q:"다음과 같이 명령을 실행한 상태이다. (괄호) 안에 'cd'라고 실행했을 때 이동되는 디렉터리로 알맞은 것은?\n\n[kaituser@www /]$ cd /usr/local/src\n\n[kaituser@www src]$ (       )\n",
c:["/","/usr/local","/usr/local/src","/home/kaituser"],
a:3,
explain:"- . 은 현재 디렉터리를 의미하며, ..은 상위 디렉터리를 의미합니다. /은 디렉터리를 구분해 주는 역할을 하며, 루트폴더를 의미합니다. ~은 사용자 홈 디렉터리를 의미합니다.(cd 만 사용해도 동일) 최종 경로는 /usr/local/src 이며, 이 위치에서 cd를 입력하게 되면 홈디렉터리로 이동하게 됩니다. [kaituser@www /]$ cd /usr/local/src [kaituser@www src]$ cd 혹은 cd ~ [kaituser@www ~]$"
},

{
id:81,
number:"63",
q:"다음 중 특정 명령을 주기적으로 실행시킬 때 사용하는 명령어로 알맞은 것은?",
c:["time","watch","strings","rdate"],
a:1,
explain:"[ihd@localhost ~]$ time ls -l real 0m0.009s → User + sys + ∝ = 합산된 총실행 시간 user 0m0.002s → User 영역에서 실행된 시간 sys 0m0.005s → 시스템 즉 커널에서 실행된 시간 time 명령어는 다른 명령어들 앞에 사용되어 해당 명령어 실행에 소요되는 시간을 표시해 줍니다. watch는 원하는 명령어의 결과를 원하는 시간에 맞게 주기적으로 리프레시(새로고침) 하여 결과를 보여주는 명령어입니다. 시스템의 자원 사용량을 모니터링 하거나, 특정 명령어를 반복적으로 입력해서 결과를 확인해야 할 때, 유용하게 사용할 수 있는 명령어 입니다. 기본적인 사용방법은 아래와 같습니다. [root@localhost]# watch [-d] [-n seconds] 'command' 종료는 ctrl + c를 하시면 됩니다. -d 옵션은 이전 출력결과와 비교하여 변경된 부분을 표시해 주는 기능 -n 옵션은 입력한 명령어의 결과를 원하는 초 단위로 출력해 주는 기능(기본 값: 2초) 사용 예) watch -d -n 10 명령어 → 명령어를 10초마다 실행하라는 의미 strings는 보통 프로그램 안에 있는 문자열을 출력할 때 사용합니다. 보통 문서의 내용을 보는 것은 cat 명령어를 이용해서 보게 되지만 프로그램 안에 있는 문자열은 strings를 이용하는 것이 보통입니다.(물론 cat으로는 프로그램 파일의 내용 확인은 안 됩니다.) 기본적인 사용방법은 아래와 같습니다. strings <옵션> <파일명> 사용 예) strings anaconda-ks.cfg → 아래에 해당 내용들이 출력됨. rdate(remote date)는 원격지의 타임서버에서 시간 정보를 가져와서 로컬 시스템의 시간과 동기화를 하는 명령어입니다. 기본적인 사용방법은 아래와 같습니다. rdate [옵션]... [타임서버 주소] 사용 예) rdate -p time.bora.net 참고로 현재의 날짜와 시간정보를 확인하고자 할때는 #date라고 입력하면 확인이 가능합니다."
},

{
id:82,
number:"64",
q:"다음 중 해킹과 관련된 도구 및 설명서들이 내장되어 있어서 정보보안을 공부하는 데 유용한 리눅스 배포판조합으로 알맞은 것은?",
c:["kali Linux, Scientific Linux","Vector Linux, Scientific Linux","Back Track, Kali Linux","Back Track, Vector Linux"],
a:2,
explain:"Back Track : 보안 테스트를 위해 만든 오픈 소스 리눅스 배포판이지만 해킹관련 정보가 많아 별명이 해킹머신으로 불림.(우분투 기반) Kali : Back track의 후속 배포판. 데비안 기반이며, 해킹도구, 해킹 툴을 포함하여 해킹 교육용으로 많이 사용됩니다. Scientific Linux는 페르미 국립 가속기 연구소가 만든 리눅스 배포판이며, 레드햇 엔터프라이즈 리눅스 기반의 자유 및 오픈 소스 운영 체제입니다. 이름에서 유추해 볼 수 있듯이 주로 연구소나 대학교 등에서 사용합니다. 벡터 리눅스(Vector Linux)는 로버트 S. 란게(Robert S. Lange)와 다렐 스타벰(Darell Stavem)이며 슬랙웨어 리눅스에서 분기한 리눅스입니다. 벡터 리눅스는 소호, 표준, 가벼운, 라이브 이렇게 4개의 판이 존재합니다."
},

{
  id: 83,
  number: "65",
  q: `다음은 특정 명령어의 실행 결과 중 일부이다. 관련 명령으로 알맞은 것은?\nxxxx to www.ihd.or.kr (211.202.42.101), 30 hops max, 60 byte packets\n1. 203.247.40.1 (203.247.40.1)  4.218 ms   4.968 ms   5.576 ms\n2. 203.247.40.2 (203.247.40.2)  0.713 ms   1.199 ms   1.463 ms\n3. 202.30.54.169 (203.30.54.169)  0.999 ms   1.216 ms   1.450 ms`,
  c: ["traceroute", "route", "dig", "ping"],
  a: 0,
  explain: `**ms(밀리세컨) : 시간을 표시하는 단위로 1밀리 세컨드는 1000분의 1초를 말합니다.
**www.ihd.or.kr (211.202.42.101)는 최종 목적지의 주소를 뜻합니다.
**30 hops max : 최대 홉은 30개까지라는 뜻입니다.(거쳐 가는 경로를 의미)

traceroute와 tracert는 인터넷에서 거치게 되는 경로를 표시하고 그 구간의 정보를 기록하고 인터넷 프로토콜 네트워크를 통해 패킷의 전송 지연을 측정하기 위한 컴퓨터 네트워크 진단 명령어입니다. tracert는 윈도우즈 계열에서 사용하고 traceroute는 리눅스 계열에서 사용합니다.

route는 라우팅테이블을 표시해 줍니다.
[ihd@localhost ~]$route
kernel IP routing table
Destination Gateway Genmask flags Metric Ref Use Iface
192.168.200.0 * 255.255.255.0 U 1 0 0 eth0
default 192.168.200.2 0.0.0.0 UG 0 0 0 eth0

dig는 Domain Information Groper의 약자로 네임서버로 부터 정보를 가져올 수 있는 명령어입니다.
사용방법은 아래와 같습니다.
dig [@server] [domain] [query type]
dig [domain]
사용예) dig google.com

ping(Paket Internet Grope)은 컴퓨터 네트워크 상태를 점검, 진단하는 명령입니다.
사용방법은 아래와 같습니다.
ping [목적지] [옵션]
사용 예) ping 127.0.0.1

위의 traceroute나 tracert와 다른 것은 거쳐가는 경로는 없고 보내는 쪽과 목적지의 주소간 통신이 원할 한지의 여부 등을 체크하게 됩니다.

네트워크상태에 대한 결과는 ICMP 프로토콜(Internet Control Message Protocol)를 통해 볼 수 있는데 DDoS 공격에 주로 사용되다보니 현재는 ICMP 프로토콜을 막는 네트워크들이 많이 있습니다.`
},

{
  id: 84,
  number: "65-1",
  q: `다음 명령의 실행 결과에 대한 설명으로 가장 알맞은 것은?\n[root@ihd ~]#traceroute ihd.or.kr\n\ntraceroute to ihd.or.kr (211.202.42.101), 30 hops max, 60 byte packets\n1. 203.247.40.1 (203.247.40.1)  4.218 ms   4.968 ms   5.576 ms\n2. 203.247.40.2 (203.247.40.2)  0.713 ms   1.199 ms   1.463 ms\n--이하생략--`,
  c: [
    "ihd.or.kr 호스트가 속한 네임 서버에 IP주소를 질의하고 있다.",
    "ihd.or.kr까지 도달하기 위해 거쳐 가는 연결된 노드들을 확인하고 있다.",
    "ihd.or.kr 호스트가 살아있는지를 확인하고 있다.",
    "ihd.or.kr이 사용하는 네임 서버들의 접속 시간이 얼마나 되는지 확인하고 있다."
  ],
  a: 1,
  explain: "traceroute 명령어는 윈도우즈의 tracert와 같이 목적지까지의 최적의 경로를 확인할 때 사용되는 명령어입니다. traceroute ihd.or.kr을 하게 되면 ihd.or.kr에 도달하기 위해 거쳐 가는 연결된 노드들을 확인할 수 있습니다. 네임서버에 IP주소를 질의하는 명령어는 nslookup이 있으며, ihd.or.kr 호스트가 살아 있는지를 확인할 때는 ping을 사용하게 됩니다."
},

{
id:85,
number:"66",
q:"패스워드 설정에 대한 설명으로 틀린 것은?",
c:["명령과 로그인 이름(예 : passwd lms)을 입력하고 Enter키를 누른다.","New Psssword : 프롬프트에서 암호를 입력하면, 화면 상에 입력한 암호가 그대로 표시된다.","암호를 다시 입력하라는 프롬프트가 나오면 다시 입력한다.","설정된 암호는 원하는 때에는 언제든 변경이 가능하다."],
a:1,
explain:"리눅스에서 패스워드를 설정하는 방법은 아래와 같습니다. [root@localhost ~]$passwd lim ← lim 이라는 계정은 이미 만들어져 있음. Changing password for user lim. New password : ← 지정 또는 변경하고자 하는 비밀번호를 입력해야 함. 만약 지정한 패스워드가 단순하다면 좀더 복잡하게 입력하라고 뜸. 하지만 그냥 지정하면 단순한 패스워드라도 사용이 가능함. Retype new password : ← 지정 또는 변경하고자 하는 비밀번호를 입력해야 함. passwd : all authentication tokens updated successfully. ← 패스워드 생성이 완료됨. 인증되어 토큰(개인식별코드)이 업데이트 성공했다는 메시지가 보임. 패스워드가 화면상에 그대로 표시가 되면 보안상 노출의 위험이 있으므로 나타나면 안됩니다."
},

{
id:86,
number:"67",
q:"일반적으로 각종 로그 파일과 사용자에게 전송된 전자 우편이 저장되는 위치는?",
c:["/home","/usr/local","/var","/etc"],
a:2,
explain:""
},

{
id:87,
number:"68",
q:"FSF의 설립자로서 GNU를 이끌면서 리눅스의 발전에 핵심적인 역할을 한 사람은?",
c:["리차드 스톨만(Richard Stallman)","리누스 토발즈(Linus Torvalds)","앤드류 타넨바움(Andrew Tanenbaum)","빌 게이츠(Bill Gates)"],
a:0,
explain:""
},

{
id:88,
number:"69",
q:"오픈소스 소프트웨어의 본질적인 의미로 틀린 것은?",
c:["GPL 등의 라이선스를 따른다.","Apache, GMP, PERL 등이 이에 해당한다.","프로그램의 소유권이 자유로운 소프트웨어이다.","프로그램의 소스 코드까지 공개되어 있는 소프트웨어이다."],
a:2,
explain:""
},

{
id:89,
number:"69-1",
q:"다음 설명에 해당하는 라이선스로 알맞은 것은?\n\n1991년 6월에 발표된 라이선스로 특허로 인하여 추가적으로 돈을 지불해야 하거나 소스 코드의 공개가 불가능하여 실행 바이너리 프로그램만 배포할 경우에 소스 코드뿐만 아니라 실행 바이너리 프로그램까지 배포할 수 없도록 하였다.",
c:["GPL v1","GPL v2","GPL v3","LGPL"],
a:1,
explain:""
},

{
id:90,
number:"69-2",
q:"다음 중 해당 라이선스가 적용된 프로그램의 소스 코드를 수정해서 사용할 경우에도 반드시 공개할 필요가 없는 조합으로 알맞은 것은?",
c:["Apache       MIT","Apache        MPL","BSD        MPL","BSD        GPL"],
a:0,
explain:""
},

{
id:91,
number:"70",
q:"Sort명령어에서 셋째 항목을 숫자로 정렬하고 나서 첫째와 둘째 항목을 문자열의 역순으로 정렬하는 명령은?",
c:["sort +2n -3 =0r -2 /etc/passwd","sort -t: +2n -3 /etc/passwd","sort -t: +6 =0f -1 /etc/passwd","sort -r /etc/passwd"],
a:0,
explain:""
},

{
id:92,
number:"71",
q:"다음은 /backup 디렉터리에 생성되는 파일을 모니터링 하는 과정이다. ( 괄호 ) 안에 들어갈 명령어로 알맞은 것은?",
c:["time","date","watch","strings"],
a:2,
explain:""
},

{
id:93,
number:"72",
q:"root 계정 및 GRUB 패스워드를 잊어버려서 root 패스워드를 복구할 수 없는 상황이다. 다음 중 리눅스 설치 디스크를 이용해서 복구하려고 할 때 선택하는 모드로 알맞은 것은?",
c:["Install or upgrade an existing system","Rescue installed system","linux dd","Boot from local drive"],
a:1,
explain:""
},

{
id:94,
number:"73",
q:"다음 (괄호) 안에 결과 값으로 알맞은 것은?\n\n$ ls\n\na a.txt aa ab.txt ac b.txt bb bb.txt\n\n$ ls -l a? | wc -l\n\n(         )",
c:["2","3","4","5"],
a:0,
explain:""
},

{
id:95,
number:"74",
q:"리눅스 설치 시에 MySQL PostgreSQL 같은 프로그램을 사용하기 위해 선택하는 패키지 그룹으로 가장 알맞은 것은?",
c:["Web Server","Database Server","Vritual Host","Software Development Workstation"],
a:1,
explain:""
},

{
id:96,
number:"74-1",
q:"리눅스 설치 시에 Apache HTTP 프로그램을 사용하기 위해 선택하는 패키지 그룹으로 가장 알맞은 것은?",
c:["Web Server","Database Server","Vritual Host","Software Development Workstation"],
a:0,
explain:""
},

{
id:97,
number:"74-2",
q:"리눅스 설치 시에 Xen 및 KVM을 사용하기 위해 선택하는 패키지 그룹으로 알맞은 것은?",
c:["Web Server","Database Server","Virtual Host","Software Development Workstation"],
a:2,
explain:""
},

{
id:98,
number:"74-3",
q:"리눅스 설치 시에 소스(source) 컴파일 도구를 기본적으로 포함하기 위해 선택하는 패키지 그룹으로 알맞은 것은?",
c:["Web Server","Database Server","Virtual Host","Software Development Workstation"],
a:3,
explain:""
},

{
id:99,
number:"75",
q:"다음 ( 괄호 ) 안에 들어갈 명령어 옵션으로 알맞은 것은?\n\n# passwd (      ) kaituser\n\nkaituser PS 2014-05-13 0 99999 7  -1  (Password set, SHA512 crypt.)",
c:["-s","-S","-p","-P"],
a:1,
explain:""
},

{
id:100,
number:"75-1",
q:"다음 중 ihduser계정의 패스워드에 잠금을 설정하여 일시적으로 로그인을 막으려고 할 때의 명령으로 알맞은 것은?",
c:["passwd -d ihduser","passwd -u ihduser","passwd -r ihduser","passwd -l ihduser"],
a:3,
explain:""
},

{
id:101,
number:"76",
q:"리눅스의 특징으로 틀린 것은?",
c:["최초 버전에서부터 멀티프로세서(Multi Processor)를 지원하였다.","초기부터 네트워크 기반으로 개발되었다.","여러 명의 사용자가 동시에 사용할 수 있다.","하드디스크를 가상메모리로 사용할 수 있어 효율적이다."],
a:0,
explain:""
},

{
id:102,
number:"76-1",
q:"다음 중 리눅스가 최초로 일터넷에 공개된 년도로 알맞은 것은?",
c:["1974년","1987년","1991년","1998년"],
a:2,
explain:""
},

{
id:103,
number:"77",
q:"다음 설명에 해당하는 명령으로 알맞은 것은?\n\n데이터의 열(Column)을 추출할 때 사용하는 명령으로 추출되는 데이터는 파일 각 줄의 글자(Character), 바이트(byte) 또는 필드(Field)가 된다.",
c:["cut","sort","split","wc"],
a:0,
explain:""
},

{
id:104,
number:"78",
q:"다음 중 파티션 분할에 대한 설명으로 틀린 것은?",
c:["파티션을 분할하면 파티션 단위의 다양한 정책 설정이 가능하다.","파티션을 분할하면 여러 운영체제의 부트로더의 사용이 가능하다.","파티션을 분할하면 부팅이 빨라진다.","파티션 분할을 통해 여러 개의 운영체제를 사용할 수 있다."],
a:2,
explain:""
},

{
id:105,
number:"78-1",
q:"다음 중 간단한 인터페이스에 적은 용량으로 막강한 기능을 가진 파티션 분할 명령으로 알맞은 것은?",
c:["fdisk","fsck","pstree","pine Composer"],
a:0,
explain:""
},

{
id:106,
number:"79",
q:"cal 명령 실행 시 올해의 달력 전체를 출력할 때 사용하는 옵션으로 알맞은 것은?",
c:["-a","-m","-s","-y"],
a:3,
explain:""
},

{
id:107,
number:"80",
q:"다음 중 시스템에 로그인한 전체 사용자에게 메시지를 전달할 때 사용하는 명령으로 알맞은 것은?",
c:["write","mesg","message","wall"],
a:3,
explain:""
},

{
id:108,
number:"81",
q:"다음 중 cut 명령으로 필드 구분자는 ':'으로 해서 /etc/passwd의 첫 번째 및 세 번째 필드 출력하는 방법으로 알맞은 것은?",
c:["cut -f: -d 1,3 /etc/passwd","cut -d: -f 1,3 /etc/passwd","cut -f: -d 1-3 /etc/passwd","ctu -d: -f 1-3 /etc/passwd"],
a:1,
explain:""
},

{
id:109,
number:"82",
q:"리눅스에 대한 설명으로 맞는 것은?",
c:["GNU 정신에 입각한 쉐어웨어이다.","상업적인 소프트웨어이다.","POSIX 규격을 따르고 있다.","유닉스를 업그레이드한 것이다."],
a:2,
explain:""
},

{
id:110,
number:"82-1",
q:"다음 중 리눅스에 대한 설명으로 틀린 것은?",
c:["프로그램의 소스가 공개되어 있다.","1991년에 최초 버전이 인터넷에 공개되었다.","배포판 회사에서는 개발 작업이 금지되어 있다.","배포판의 종류로는 레드헷, 데비안, 슬랙웨어 등이 있다."],
a:2,
explain:""
},

{
id:111,
number:"83",
q:"다음 중 명령 행에서 c라고 입력하면 clear라는 명령이 실행되도록 설정하려고 할 때 알맞은 것은?",
c:["alias clear c","alias c clear","alias clear=c","alias c=clear"],
a:3,
explain:""
},

{
id:112,
number:"84",
q:"다음 중 rm 명령으로 .txt로 끝나는 파일들을 삭제하기 전에 삭제 여부를 하나씩 확인하려고 할 때 ( 괄호 ) 안에 들어갈 옵션으로 알맞은 것은?\n\n$ rm (      ) *.txt",
c:["-I","-y","-q","-r"],
a:0,
explain:""
},

{
id:113,
number:"85",
q:"/etc/passwd 파일의 7개 필드 관련 정보를 얻기 위한 명령으로 알맞은 것은?",
c:["man passwd","man 1 passwd","man /etc/passwd","man 5 passwd"],
a:3,
explain:""
},

{
id:114,
number:"86",
q:"bash 환경에서 아래 명령의 실행 결과에 대한 설명으로 가장 적절한 것은?\n\n#export PATH=$PATH:/etc",
c:["기존의 경로(PATH)를 제거하고 새로운 경로를 추가하였다.","기존의 경우(PATH)에 /etc라는 새로운 경로를 추가하였다.","잘못된 명령으로, export$PATH=PATH:/etc로 실행하는 것이 옳다.","잘못된 명령으로, exportPATH=PATH:/etc로 실행하는 것이 옳다."],
a:1,
explain:""
},

{
id:115,
number:"87",
q:"/etc/shadow 파일에 지정되어 있지 않은 항목은?",
c:["사용자명","패스워드 만료 전 경고기간","계정 만료기간","로그인 쉘"],
a:3,
explain:""
},

{
id:116,
number:"88",
q:"다음 중 일정시간동안 작업을 하지 않는 사용자를 강제적으로 로그아웃되도록 설정할 때 사용하는 파일로 알맞은 것은?",
c:["/etc/inittb","/etc/profile","/etc/issue","/etc/motd"],
a:1,
explain:""
},

{
id:117,
number:"89",
q:"교육용 유닉스로 리눅스 개발의 시발점이 된 운영체제는?",
c:["Minix","Windows 2000","Mac OS X","Solarls"],
a:0,
explain:""
},

{
id:118,
number:"89-1",
q:"다음 중 리눅스 개발에 영향을 준 미닉스(Minix)운영체제를 개발한 인물로 알맞은 것은?",
c:["리누스 토발즈","리처드 스톨만","앤드루 스튜어트 타넨바움","데니스 리치"],
a:2,
explain:""
},

{
id:119,
number:"90",
q:"파이프(pipe)에 대한 설명으로 틀린 것은?",
c:["한 명령의 출력결과를 다른 명령으로 보내 주는 역할을 한다.","여러 명령을 조합할 때 사용한다.","command 1 | command 2 와 같이 \"|\" 기호를 사용한다.","두 명령어를 연결할 때 임시파일이 생성된다."],
a:3,
explain:""
},

{
id:120,
number:"90-1",
q:"다음 중 파이프(pipe)에 대한 설명으로 알맞은 것은?",
c:["실행된 명령의 입력을 다른 명령의 출력으로 보내는 도구이다.","하나의 명령행에 여러 개의 파이프를 사용하는 것도 가능하다.","파이프라인의 각 명령은 하나의 프로세스로 진행된다.","파이프를 만드는 기호는 '>'이다."],
a:1,
explain:""
},

{
id:121,
number:"90-2",
q:"다음 중 명령에 대한 출력이나 입력을 원하는 위치로 바꿀 때 사용되는 리다이렉션 기호로 틀린 것은?",
c:[">",">>","<","~"],
a:3,
explain:""
},

{
id:122,
number:"91",
q:"다음 중 일정시간동안 작업을 하지 않는 사용자를 강제적으로 로그아웃되도록 설정할 때 사용하는 환경변수로 알맞은 것은?",
c:["LOGOUT","EXIT","TMOUT","SESSION"],
a:2,
explain:""
},

{
id:123,
number:"92",
q:"리눅스 배포판에 대한 설명으로 맞는 것은?",
c:["웹 브라우저만 패키지 형태로 만들어 놓은 것","리눅스 유틸리티만 패키지 형태로 만들어 놓은 것","서버용 프로그램만 패키지 형태로 만들어 놓은 것","리눅스 전체 시스템을 구성하는 소프트웨어를 패키지 형태로 만들어 놓은 것"],
a:3,
explain:""
},

{
id:124,
number:"93",
q:"시스템을 10분 후에 재시작하기 위한 명령은?",
c:["shutdown -r +10","shutdown -h +10","shutdown -r 00:10","shutdown -h 00:10"],
a:0,
explain:""
},

{
id:125,
number:"94",
q:"리눅스의 기본 명령어에 대한 설명으로 틀린 것은?",
c:["내부명령어는 셸에 내장되어 있는 명령어로 셸(Shell)이 명령어를 이해한다.","외부명령어는 보통 /bin 안에 파일의 형태로 존재한다.","외부명령어는 실행 시 새로운 서브 프로세스를 fork하여 실행한다.","내부명령어는 실행 시 새로운 서브 프로세스를 exec하여 실행한다."],
a:3,
explain:""
},

{
id:126,
number:"95",
q:"다음 명령의 실행결과에 대한 설명으로 가장 적절한 것은?\n\nihd@ihd.or.kr./etc$ users\n\nihd ihd hong linux master",
c:["/etc 디렉토리에 대한 접근권한이 있는 사용자들을 확인하고 있다.","시스템에 로그인한 사용자 계정을 조회하고 있다.","자신의 계정이 속해 있는 그룹들을 조회하고 있다.","자신의 계정이 속해있는 그룹에 어떤 계정들이 있는지 조회하고 있다."],
a:1,
explain:""
},

{
id:127,
number:"96",
q:"아래의 설명에서 file B의 뒷 부분에 Fila A 파일의 내용을 추가하여 저장하는 명령은?",
c:["cat fileA >> fileB","cat fileA > fileB","cat fileA << fileB","cat fileA fileB"],
a:0,
explain:""
},

{
id:128,
number:"97",
q:"다음 중 특정 도메인이 사용하는 IP 주소를 조회하는 명령으로 알맞은 것은?",
c:["ip","route","hostname","dig"],
a:3,
explain:""
},

{
id:129,
number:"97-1",
q:"다음은 ihd.or.kr의 메일 서버 관련 정보를 조회하는 과정이다. (괄호) 안에 들어 갈 옵션으로 알맞은 것은 ?\n\n#dig ihd.or.kr (   )",
c:["mx","mail","type=mail","type=mx"],
a:0,
explain:""
},

{
id:130,
number:"98",
q:"현재 시스템에 S-ATA 타입 디스크를 장착하여 사용중이다. USB 메모리를 시스템에 연결했을 때 인식되는 장치 파일명으로 알맞은 것은?",
c:["/dev/hda","/dev/hdb","/dev/sda","/dev/sdb"],
a:3,
explain:""
},

{
id:131,
number:"98-1",
q:"다음 중 파티션과 장치명에 대한 설명으로 알맞은 것은?",
c:["hda 첫 번째 IDE HDD를 나타낸다.","sd는 외장식 IDE HDD를 나타낸다.","hdb1은 첫 번째 IDE HDD의 2번째 파티션을 나타낸다.","sdb6은 두 번째 SCSI HDD의 extended 파티션을 나타낸다."],
a:0,
explain:""
},

{
id:132,
number:"99",
q:"파일시스템의 일관성을 검사하고 손상된 파일시스템을 복원하는 명령은?",
c:["df","du","fsck","fdisk"],
a:2,
explain:""
},

{
id:133,
number:"100",
q:"SIGTERM 시그널의 의미는 ?",
c:["프로세스를 강제 종료시킨다.","프로세스에게 스스로 종료하라고 지시한다.","프로세스에게 자식 프로세스가 종료되었음을 알려준다.","프로세스를 제어하는 터미널이 종료되었음을 알려준다."],
a:1,
explain:""
},

{
id:134,
number:"101",
q:"하나의 하드 디스크를 몇 개의 영역 분할하여 사용할지 설정하는 것으로 그 용어와 툴(Tool)의 조합이 맞는 것은?",
c:["MBR, FDISK","MBR, GRUB","파티션, Disk Druid","파티션, GRUB"],
a:2,
explain:"수동 파티션 도구인 Disk Druid는 레드햇 엔터프라이즈에서 사용하는 파티션 분할 프로그램입니다."
},

{
id:135,
number:"102",
q:"현재 시스템 접속자의 수를 숫자로 표시하는 명령은?",
c:["who","who | wc -c","who | wc -l","wc | who"],
a:2,
explain:"\"시스템 접속자의 수\"는 who로 검색했을 때 하나의 줄에 하나씩 표현이 되므로 -l 옵션을 사용하면 줄 단위로 표시를 해 줍니다. wc는 수를 세어주는 명령어이므로 2줄이 표시되는 것이 정확합니다."
},

{
id:136,
number:"103",
q:"다음은 어떤 명령어의 실행결과이다. (  )안에 들어갈 명령어로서 가장 적절한 것은?\n\n$ (    ) com1.txt com2.txt\n\ncom1.txt com2.txt differ, char 3,line 1",
c:["rm","cmp","mkdir","ls"],
a:1,
explain:"cmp는 유사한 두 파일을 비교하여 처음으로 틀린 문자가 나타나는 위치만을 출력하는 명령어입니다. com1.txt파일과 com2.txt파일을 비교해서 differ(다른) 것은 char 3,line1은 line1의 3번째 문자가 다르다는 의미입니다."
},

{
id:137,
number:"104",
q:"다음 중 리눅스를 정상 설치했을 경우 기본적으로 생성되는 파일 시스템로 틀린 것은?",
c:["Swap 파일 시스템","하나 이상의 Ext3(혹은 Ext4 등의 Native) 파일 시스템","Proc 파일 시스템(/proc)","RamDrive 파일 시스템"],
a:3,
explain:"아래의 항목은 리눅스 설치시 기본으로 설치되는 파일시스템의 내용입니다. [root@ihd etc]# cat /etc/fstab  cat 명령어로 /etc/fstab의 내용을 확인합니다. LABEL=/ / ext3 defaults 1 1 LABEL=/boot /boot ext3 defaults 1 2 tmpfs /dev/shm tmpfs defaults 0 0 devpts /dev/pts devpts gid=5,mode=620 0 0 sysfs /sys sysfs defaults 0 0 proc /proc proc defaults 0 0 LABEL=SWAP-sda3 swap swap defaults 0 0 RamDrive는 말 그대로 메모리(RAM)을 드라이브(Disk)로 설정해 사용하는 것을 말합니다."
},

{
id:138,
number:"105",
q:"사용자 계정관리에 대한 설명으로 틀린 것은?",
c:["일반적으로 사용자 계정을 생성할 때는 useradd 명령어를 사용한다.","사용자 계정변경을 위한 suermod명령 사용시 사용자 계정 홈 디렉토리를 설정하고자 할때는 -d 옵션을 사용한다.","사용자의 그룹에 대한 정보는 /etc/group 파일에 저장되어 있다.","/etc/shadow 파일은 사용자의 uid, gid등의 정보를 포함하고 있다."],
a:3,
explain:"uid나 gid를 확인할 수 있는 항목은 /etc/passwd에서 확인이 가능합니다."
},

{
id:139,
number:"106",
q:"리눅스에서 최상위 디렉터리는?",
c:["/boot","/home","/","/mnt"],
a:2,
explain:""
},

{
id:140,
number:"107",
q:"다음 중 우분투(ubuntu) 리눅스의 기반이 되는 리눅스로 알맞은 것은?",
c:["Fedora","RHEL","Debian","Slackware"],
a:2,
explain:"슬랙웨어계열 : Slax 또는 Slax OS, Vector Linux, DeLi Linux, Frugalware, Salix OS 레드햇 계열 : Redhat Enterprise Linux, CentOS, Fedora, AnNyung Linux(안녕), Oracle Enterprise Linux, Scientific Linux, 타이젠 데비안계열 : Debialn,우분투, 민트, Kali Linux, knoppix, crunchBang Linux, Steam OS, Damn Small Linux, elementary OS, 기린, 하모니카 등 맨드리바계열 : Open Mandriva, Mageia, PCLinuxOS 안드로이드계열 : Android, chrome OS, Remix OS, Polaris OS"
},

{
id:141,
number:"108",
q:"다음 중 VirtualBox와 같은 가상화 프로그램으로 리눅스를 설치할떄 선택하는 IPv4 설정항목으로 가장 알맞은 것은?",
c:["수동","다른 컴퓨터와 공유","사용안함","자동(DHCP)"],
a:3,
explain:"DHCP는 IP 주소를 자동으로 할당해 주는 서버입니다. 자동으로 IP주소를 할당 받는 다는 의미"
},

{
id:142,
number:"109",
q:"다음 중 명령어의 실행 결과가 나머지 셋과 다른 것은?",
c:["cd","cd ~","cd $HOME","cd HOME"],
a:3,
explain:"①②③은 홈디렉터리로 이동하지만 cd HOME을 하면 \"그런 폴더나 파일은 없다고 뜹니다.\" 만약 cd /home/계정명 이라고 하면 이때는 해당 계정의 홈 디렉터리로 이동하게 됩니다."
},

{
id:143,
number:"110",
q:"다음 중 cp 명령으로 디렉터리를 복사할 때 사용하는 옵션으로 틀린 것은?",
c:["-r","-R","-a","-d"],
a:1,
explain:"문제의 핵심은 디렉터리를 복사할 때입니다. cp 옵션 [복사할 대상] [복사할 위치] -a : 원본파일의 속성, 링크정보들을 그대로 유지하고 복사 -d : 복사할 파일의 심볼릭파일이면, 심볼릭 정보를 그대로 유지한 상태로 복사 -f : 복사할 파일의 사용자에게 확인 없이 강제로 복사 -r : 일반 파일이며, 그냥 복사되고, 만약 원본이 경로면, 그 경로와 함께 경로 안에 있는 모든 하위 경로, 파일들이 복사됨. -R : 경로를 복사할 경우에는 그 안에 포함된 모든 하위 경로와 파일들을 모두 복사 -i : 만약 복사 대상 파일이 이미 있으면 사용자에게 어떻게 처리할 것인지 물어보는 프롬프트를 나타나게 함. -p : 원본 파일의 권한과 소유권을 유지하면서 복사"
},

{
id:144,
number:"110-1",
q:"cp명령에서 복사할 장소에 이미 동일한 파일명이 존재할 경우 그대로 덮어쓰는 옵션으로 알맞은 것은?",
c:["-f","-a","-i","-p"],
a:0,
explain:"cp 옵션 [복사할 대상] [복사할 위치] -a : 원본파일의 속성, 링크정보들을 그대로 유지하고 복사 -d : 복사할 파일의 심볼릭파일이면, 심볼릭 정보를 그대로 유지한 상태로 복사 -f : 복사할 파일의 사용자에게 확인 없이 강제로 복사 (복사 대상 파일이 이미 그 위치에 존재한다면 파일을 지우고 강제로 복사) -r : 일반 파일이며, 그냥 복사되고, 만약 원본이 경로면, 그 경로와 함께 경로 안에 있는 모든 하위 경로, 파일들이 복사됨. -R : 경로를 복사할 경우에는 그 안에 포함된 모든 하위 경로와 파일들을 모두 복사 -i : 만약 복사 대상 파일이 이미 있으면 사용자에게 어떻게 처리할 것인지 물어보는 프롬프트를 나타나게 함. 얼핏보면 i인 것 같지만 i는 어떻게 할 것인지 사용자에게 물어 보게 됩니다. -f를 정답으로 처리 했을 듯 함."
},

{
id:145,
number:"111",
q:"현재 호스트에서 ihd.or.kr까지 연결되는 과정을 알고 싶을 때 사용할 명령은?",
c:["traceroute ihd.or.kr","ping ihd.or.kr","telnet ihd.or.kr","ftp ihd.or.kr"],
a:0,
explain:"리눅스 시스템에서 경로를 상세하게 추적하는 명령어는 traceroute입니다. ping은 과정이 없이 목적지까지의 정보 전달이 원할한지만을 확인할 수 있습니다."
},

{
id:146,
number:"112",
q:"다음은 job.txt 파일의 내용을 출력한 것이다.\n\n다음 중 'grep -v [abc] job.txt' 명령을 실행한 결과에 대한 설명으로 알맞은 것은?\n\n#cat job.txt\n\nprogrammer\n\nengineer\n\ndesigner\n\nabc",
c:["programmer만 결과로 출력된다.","engineer와 designer 결과로 출력된다.","programmer와 abc가 결과로 출력된다.","programmer, engineer, designer가 결과로 출력된다."],
a:1,
explain:"패턴 [abc] 의 의미: a 또는 b 또는 c 중 어느 한 문자라도 포함된 줄을 찾습니다. programmer: 'a'가 포함됨 (매칭) engineer: a, b, c 모두 없음 (불일치) designer: 'c'가 포함되지 않았고, a, b도 없음 (불일치) abc: 'a', 'b', 'c' 모두 포함됨 (매칭) 옵션 -v (invert-match) 의 역할: 패턴과 일치하지 않는(매칭되지 않는) 줄만 선택하여 출력합니다. 결과 도출: 패턴 [abc]에 걸리는 줄은 programmer와 abc입니다. 이 줄들을 제외하고(-v) 남은 줄은 engineer와 designer입니다. 만약 'abc'라는 문자열 그 자체를 제외하고 싶다면 대괄호 없이 grep -v \"abc\" job.txt를 사용해야 합니다."
},

{
id:147,
number:"112-1",
q:"다음 중 grep 명령으로 jalin.txt에서 'ihd'  또는 'kait'라는 문자열을 검색하는 방법으로 알맞은 것은?",
c:["grep 'ihd | kait' jalin.txt","grep -e 'ihd | kait' jalin.txt","grep -E 'ihd | kait' jalin.txt","grep -p 'ihd | kait' jalin.txt"],
a:2,
explain:"grep -E 옵션을 사용하게 되면 지정된 파일에서 ihd와 kait를 찾아서 출력해 줍니다."
},

{
id:148,
number:"112-2",
q:"다음 중 현재 디렉터리의 하위 디렉터리까지 모두 포함하여 linuxmaster라는 문자열을 포함한 파일을 검색하는 명령으로 가장 알맞은 것은?",
c:["find . -string linuxmaster -print","grep -r linuxmaster*","ls -al | grep linuxmaster","cat * | grep linuxmaster"],
a:1,
explain:"grep -r 옵션을 사용하게 되면 하위 디렉터리 까지 검색 범위를 확장하게 됩니다."
},

{
id:149,
number:"112-3",
q:"다음은 job.txt 파일의 내용을 출력한 것이다.\n\n다음 중 'grep  [abc]  job.txt' 명령을 실행한 결과에 대한 설명으로 알맞은 것은?\n\n#cat job.txt\n\nprogrammer\n\nengineer\n\ndesigner\n\nabc",
c:["programmer만 결과로 출력된다.","engineer와 designer 결과로 출력된다.","programmer와 abc가 결과로 출력된다.","programmer, engineer, designer가 결과로 출력된다."],
a:2,
explain:"패턴 [abc]의 의미: 줄 내에 a 또는 b 또는 c 중 단 한 글자라도 포함되어 있다면 매칭(선택)됩니다. 각 항목 검사: programmer: 중간에 'a'가 포함되어 있으므로 매칭됩니다. engineer: 'a', 'b', 'c' 중 어떤 문자도 포함되어 있지 않아 매칭되지 않습니다. designer: 이 단어 역시 'a', 'b', 'c' 중 어떤 문자도 포함되어 있지 않아 매칭되지 않습니다. abc: 'a', 'b', 'c'가 모두 포함되어 있으므로 당연히 매칭됩니다. 결과 도출: 매칭된 programmer와 abc 두 줄이 화면에 출력됩니다. 이전에 풀었던 112번 문제에서는 일치하지 않는 것을 찾는 -v 옵션이 있었지만, 이번에는 옵션이 없으므로 패턴과 일치하는 항목만 출력되는 것입니다."
},

{
id:150,
number:"113",
q:"다음 명령의 실행결과에 대한 설명으로 가장 적절한 것은?\n\n#useradd -d /home/userid -g users -s /bin/sh userid",
c:["사용자 계정의 각종 설정들을 변경하고 있다.","userid 그룹에 users 계정을 추가하고 있다.","홈 디렉토리를 /home/userid, 기본 그룹을 suers, 로그인 쉘을 /bin/sh로 지정하며 userid 계정을 생성하고 있다.","userid 계정의 홈 디렉토리, 기본그룹, 로그인 쉘 등의 설정들을 조회하고 있다."],
a:2,
explain:"useradd 옵션 -d : 홈 디렉터리 위치를 지정 -g : 새로운 사용자의 그룹을 지정 -G : 새로운 사용자의 보조그룹을 지정 -u : 새로운 사용자의 UID를 지정 -p: 새로운 사용자를 추가하면서 동시에 패스워드를 지정 -s : 새로운 사용자의 쉘을 지정"
},

{
id:151,
number:"113-1",
q:"다음 중 사용자 계정 추가 시 기본적으로 설정되는 항목으로 틀린 것은?",
c:["Home directory","기본 셸","그룹 및 그룹id","vi 편집기"],
a:3,
explain:"계정을 생성하게 되면, 아래와 같이 /etc/passwd라는 항목에 만들어진 계정이 나타납니다. 해당 필들의 값을 보면, 계정명:패스워드:UID:GID:설명:홈디렉터리:셸정보를 확인할 수 있습니다. 하지만 vi 편집기를 기본적으로 설정해 주지는 않습니다."
},

{
id:152,
number:"113-2",
q:"다음 명령에 대한 설명으로 맞는 것은?\n\n#useradd -f 5 ihduser",
c:["ihduser 계정의 우선순위를 5만큼 낮추어서 생성한다.","ihduser 계정은 패스워드 사용기한 만료 후 5일 동안만 사용할 수 있도록 한다.","ihduser 계정의 id를  5로 지정한다.","ihduser 계정의 passwd 파일내의 위치를 5만큼 앞쪽으로 생성한다."],
a:1,
explain:"useradd 옵션 -d : 홈 디렉터리 위치를 지정 -g : 새로운 사용자의 그룹을 지정 -G : 새로운 사용자의 보조그룹을 지정 -u : 새로운 사용자의 UID를 지정 -p: 새로운 사용자를 추가하면서 동시에 패스워드를 지정 -s : 새로운 사용자의 쉘을 지정 -f : 비밀번호가 만료된 후 계정이 만료될 때까지의 일수"
},

{
id:153,
number:"114",
q:"root(SuperUser)가 아닌 새로운 사용자에게 시스템에 대한 사용권을 부여하는 명령어는?",
c:["useradd","plususer","useraddsystem","createuser"],
a:0,
explain:"리눅스 시스템에서 사용자를 추가하는 명령어는 useradd 또는 adduser로 생성이 가능합니다."
},

{
id:154,
number:"115",
q:"시스템의 메모리 사용량 정보를 확인하는 명령어는?",
c:["dmesg","free","stat","find"],
a:1,
explain:""
},

{
id:155,
number:"116",
q:"파티션을 분할하는 장점으로 틀린 것은?",
c:["부팅 시 파일시스템 점검시간을 단축한다.","파일의 크기가 커질 경우 다른 파티션을 활용할 수 있다.","바이러스등으로 인해 시스템에 가해지는 피해를 줄일 수 있다.","특정 파티션이 손상되어도 타 파티션의 자료는 보존되기 때문에 안정성을 보장할 수 있다."],
a:1,
explain:"파티션 분할을 통해 ①③④의 장점이 있습니다. 하지만 파일의 크기가 커진다고 하여 해당 파일을 분할하여 다른 파티션에 저장하는 것을 장점으로 보기는 어렵습니다."
},

{
id:156,
number:"117",
q:"다음 중 리눅스 커널이 들어있는 디렉터리로 알맞은 것은?",
c:["/boot","/etc","/lib","/tmp"],
a:0,
explain:""
},

{
id:157,
number:"118",
q:"리눅스용 그래픽 사용자 인터페이스?",
c:["MS 윈도우즈","KDE","OS/2","Mac OS X"],
a:1,
explain:"OS/2는 IBM에서 개발한 운영체제이며, Mac OS X는 애플의 X 윈도우즈 입니다. KDE는 리눅스용 그래픽 사용자 인터페이스 입니다."
},

{
id:158,
number:"119",
q:"다음에서 설명하는 리눅스 배포판으로 알맞은 것은?\n\n2006년 2월에 Knoppix 기반으로 만들어진 리눅스 배포판으로 해킹과 관련된 도구와 설명서가 내장되어 있어서 정보보안을 테스트할 때 유용하다. 2012년 8월에 우분투 기반으로 마지막 버전이 출시되었다.",
c:["BackTrack","Kali Linux","Scientific Linux","Vector Linux"],
a:0,
explain:"우분투기반의 해킹 관련 리눅스는 백트랙이며 이러한 백트랙을 기반으로 kali Linux가 개발되었습니다. 칼리 리눅스는 데비안 계열의 리눅스입니다."
},

{
id:159,
number:"120",
q:"다음 중 ihduser 계정의 삭제할 때 그 사용자의 파일 및 디렉터리를 같이 제거하려고 할 때 알맞은 것은?",
c:["userdel ihduser","userdel -d ihduser","userdel -r ihduser","userdel -e ihduser"],
a:2,
explain:"userdel : 계정삭제[계정만 삭제} userdel -r : 계정에 대한 모든 정보 삭제[계정+홈 디렉터리도 삭제] userdel -f : 계정을 강제로 삭제Userdel –R : 계정 삭제시 계정의 홈 디렉토리의 하위 디렉터리까지 함께 삭제"
},

{
id:160,
number:"121",
q:"다음 중 '/dev/sda6'에 대한 설명으로 알맞은 것은?",
c:["6번째 S-ATA 유형이 디스크이다.","6번째 주 파티션이다.","2번째 확장 파티션이다.","2번째 논리 파티션이다."],
a:3,
explain:"sd는 STAT유형의 디스크로 a는 첫번째 디스크라는 의미입니다. 주파티션은 하나의 디스크에서 최대 4개까지 생성 가능합니다. 그런 의미에서 1-3은 주파티션으로 설정하고 4번째는 확장파티션으로 설정 그리고 5-6은 논리파티션으로 할당 가능합니다 하나의 디스크에는 주파티션은 최대 4개까지 생성가능하며, 확장파티션은 1개, 논리 파티션은 12개 설정이 가능합니다."
},

{
id:161,
number:"122",
q:"다음은 ls -l 명령을 실행시킨 결과이다. 이에 대한 설명으로 틀린 것은?\n\n-rwxr-xr-x ihd project 1024 Aug 13 10:10 client.c",
c:["client.c의 소유자는 ihd이다.","소유자는 client.c를 수정할 수 없다.","project 그룹에 속한 사람은 client.c의 내용을 볼 수 있다.","일반사용자도 client.c를 실행할 수 있다."],
a:1,
explain:"소유자는 rwx의 권한을 모두 갖고 있으므로 수정이 가능합니다."
},

{
id:161,
number:"123",
q:"데비안 배포판에서 제공하고 있는 패키지 관리용 도구는?",
c:["rpm","debian","dpkg","Mtoo"],
a:2,
explain:"패키지 관리기법( 관리 기능 낮은 수준  높은 수준 ) - 레드햇 : RPM - YUM - 데비안 : dpkg(dselect, alien) - apt-get - aptitude - 수세 : YaST(yes another setup tool)라는 운영체제 설치 및 구성도구이며, Zypp 또는 Zypper를 통해 패키지 관리기능을 제공"
},

{
id:163,
number:"124",
q:"다음 ( 괄호 ) 안에 들어갈 명령으로 알맞은 것은?\n\n# (     ) www.ihd.or.kr\n\nServer :                    168.126.63.1\n\nAddress :                  168.126.63.1#53\n\nNon-authoritative answer.\n\nName : www.ihd.or.kr\n\nAddress : 211.202.42.101",
c:["host","hostname","nslookup","dig"],
a:2,
explain:""
},

{
id:164,
number:"125",
q:"다음 명령의 실행 결과에 대한 설명으로 적절한 것은?\n\n[ihd@ihdihd]$ ls -al >more",
c:["현재 디렉토리의 파일 목록을 한 페이지씩 나누어 출력한다.","현재 디렉토리의 파일 목록을 more라는 파일에 저장한다.","현재 디렉토리의 파일 목록을 모니터에 출력하고, 이를 more 파일에 저장한다.","more 파일의 정보를 조회한다."],
a:1,
explain:"리다이렉션 기호를 이용하면 파일 목록이 출력되지 않고 바로 more파일에 저장됩니다."
},

{
id:165,
number:"126",
q:"rm -r [디렉터리]의 명령으로 사용했을 때의 결과는?",
c:["사용자의 확인에 의하여 파일과 디렉터리를 지운다.","디렉터리 내의 파일뿐만 아니라 하위 디렉터리와 그 안의 파일까지 모두 삭제한다.","안전하게 파일과 디렉터리를 지울 수 있는 명령어이다.","디렉터리 내의 각각의 파일을 지우는 정보를 자세히 보여준다."],
a:1,
explain:"rm -r을 하게 되면 사용자의 확인 없이 바로 삭제가 적용됩니다. 특히 디렉터리 냉의 파일과 폴더가 삭제되면 하위 폴더나 파일도 함께 삭제됩니다."
},

{
id:166,
number:"127",
q:"다음은 ihd.orkr의 메일 서버 관련 정보를 조회하는 과정이다. (괄호)안에 들어갈 옵션으로 알맞은 것은?\n\n#nslookup (      ) ihd.or.kr",
c:["mx","type=mx","-mx","-type=mx"],
a:3,
explain:"nslookup을 통해 MX레코드가 잘 설정되었는지 확인이 할 수 있습니다. nslookup -type=mx [도메인주소] 또는 nslookup -q=mx [도메인주소] 또 다른 방법은 cmd창에서 nslookup을 입력 후 >set type=mx 또는 set q=mx >도메인주소 와 같은 방법으로 확인할 수 있습니다."
},

{
id:167,
number:"128",
q:"다음 중 텍스트 형식이 아닌 파일(non-text file)에서 문자열을 추출할 때 사용하는 명령으로 알맞은 것은?",
c:["mesg","stty","file","strings"],
a:3,
explain:"strings는 보통 프로그램 안에 있는 문자열을 출력할 때 사용합니다.보통 문서의 내용을 보는 것은 cat 명령어를 이용해서 보게 되지만 프로그램 안에 있는 문자열은 strings를 이용하는 것이 보통입니다.(물론 cat으로는 프로그램 파일의 내용 확인은 안 됩니다.) 기본적인 사용방법은 아래와 같습니다. strings <옵션> <파일명> 사용 예) strings anaconda-ks.cfg → 아래에 해당 내용들이 출력됨."
},

{
id:168,
number:"129",
q:"다음과 같이 명령을 실행한 상태이다. (괄호) 안에 'cd ..'라고 실행했을 때 이동되는 디렉터리로 알맞은 것은?\n\n[kaituser@www /]$ cd /usr/local/src[kaituser@www src]$ (       )",
c:["/","/usr/local","/usr/local/src","/home/kaituser"],
a:1,
explain:". 은 현재 디렉터리를 의미하며,..은 상위 디렉터리를 의미합니다./은 디렉터리를 구분해 주는 역할을 하며, 루트디렉터리를 의미합니다.~은 사용자 홈 디렉터리를 의미합니다.(cd 만 사용해도 동일) 최종 경로는 /usr/local/src 이며, 이 위치에서 cd를 입력하게 되면 홈디렉터리로 이동하게 됩니다.[kaituser@www /]$ cd /usr/local/src[kaituser@www src]$ cd 혹은 cd ~[kaituser@www ~]$"
},

{
id:169,
number:"130",
q:"grub.conf 파일의 내용이 지워져서 GRUB 부트 메뉴에서 직접 입력하여 설정하려고 한다.",
c:["[a]","[b]","[c]","[e]"],
a:2,
explain:"GRUB의 멀티부트 메뉴 화면에서 [a], [c], [e] 키를 누르면 각각의 모드로 진입 할 수 있습니다. [a]는 kernel의 파라미터를 추가할 수 있게 하는 모드입니다. [e]는 멀티부트 메뉴의 리스트 항목을 직접 편집 할 수 있게 해주는 모드입니다. [c] (command) GRUB의 명령행 인터페이스(CLI) 모드로 진입합니다. grub.conf 파일이 손상되었을 때 커널 위치나 루트 파티션을 직접 타이핑하여 부팅을 시도할 수 있습니다."
},

{
id:170,
number:"132",
q:"다음 중 사용자 계정정보를 UID 순으로 출력해 주는 명령어는 무엇인가?",
c:["show users","users","lslogin","lslogins"],
a:3,
explain:"lslogins는 사용자 계정정보를 UID순으로 출력해 주는 명령어이다."
},

{
id:171,
number:"133",
q:"다음 중 GNU 프로젝트에 의해 개발된 프로그램으로 틀린 것은 무엇인가?",
c:["gcc","emacs","KDE","GNOME"],
a:2,
explain:"GNU는 GNU’s Not Unix! = GNU는 유닉스가 아니다 = GNU) 그누 프로젝트(GNU Project)는 유닉스의 상업적 확산에 반발하여 리처드 스톨만과 그의 팀이 무료로 개발, 배포하고 있는 유닉스 호환 운영체제를 말합니다. 또한 정보의 공유 프로젝트 자체를 말하기도합니다. (참고로 GNU, 그누는 “소목, 소과의 누영양속에 속하는 동물임) 이렇게 리처드 스톨만이 만들어 사용하던 것들이 gcc, emacs, GNOME,gzip 등이 있습니다. gcc는 GNU Compiler Collection을 줄여서 GCC라고 부름.(GNU 컴파일러 모음)"
},

{
id:172,
number:"134",
q:"123 명령어를 실행하면, ls -alF가 실행된다. 이 명령어의 사용을 중단하려할 때 괄호 안에 들어갈 명령으로 알맞은 것은 무엇인가?\n\n#(     ) 123",
c:["alias","unalias","which","whatis"],
a:1,
explain:"alias는 긴 명령어를 짧은 별명으로 만들어서 설정하는 것을 말합니다. 예를들어 #alias 123='ls -alF' #unalias 123 로 설정한 후 # 123 을 입력하게 되면 ls -alF가 동작하게 됩니다. 여기서 주의 해야할 부분은 띄어쓰기와 '명령어'입니다. 123='ls -alF'와 같이 띄어쓰기를 주의해야 하며, 작은 따옵표를 꼭 입력해 주어야 합니다. 이러한 alias를 해제하는 방법은 unalias 123을 해 주시면 123으로 설정해 놓은 별명이 해제 됩니다."
},

{
id:173,
number:"135",
q:"다음 중 ihduser 사용자의 패스워드의 사용을 일시적으로 막으려고 할 때 알맞은 것은?",
c:["passwd -d ihduser","passwd -u ihduser","passwd -r ihduser","passwd -l ihduser"],
a:3,
explain:"passwd명령어는 사용자 계정에 패스워드를 설정할 수도 있고, 해제하거나 일시적으로 사용을 제한하거나 패스워드 사용을 아예 막을 때 사용합니다. passwd -l 또는 usermod -L은 일시적인 패스워드 사용을 막을 때 사용하는 옵션 passwd -u 또는 usermod -U는 일시적인 제한을 해제할 때 사용하는 옵션 passwd -d는 계정에 대한 암호를 사용하지 못하게 하는 경우(주로 퇴사한 직원의 계정을 막을 때 사용)"
},

{
id:174,
number:"136",
q:"다음 중 아파치 라이선스를 적용하는 소프트웨어로 알맞은 것은?",
c:["CentOS","Hadoop","Firefox","OS X"],
a:1,
explain:"아파치(Apache)라이선스 상업적 사용가능. 재배포시 소스공개의무 없음. 재배포시 라이선스 포함 및 출처를 공개함. CentOS는 GPL 라이선스 사용 Hadoop(하둡)은 Apache Hadoop 이라고도 부릅니다. 대용량의 빅데이터를 처리하는 분산파일시스템과 빅데이터의 자료를 처리하기 위한 분산처리 시스템을 제공합니다. Firefox는 모질라재단의 웹브라우저로 GPL 라이선스 사용 OS X는 애플 퍼블릭 소스 라이선스 사용"
},

{
id:175,
number:"136-1",
q:"다음에서 설명하는 라이센스로 알맞은 것은?\n\n해당 소프트웨어를 누구나 개작할 수 있고, 수정본의 재배포 시에 소스 코드의 비공개가 가능하다.\n\n이 라이선스가 적용된 소프트웨어에는 X window System, JQuery, Node.js 등이 있다.",
c:["GPL","MPL","MIT","BSD"],
a:2,
explain:"MIT 라이선스는 매사추세츠 공과대학교(MIT)을 기원으로 하는 소프트웨어 라이선스 중 가장 대표적입니다. X11 License 또는 X window License로 표기되기도합니다. 보통 MIT 라이선스의 소트프웨어를 개조하여 제품을 만들어도 오픈 소스를 배포해야 한다는 규정이 없어 제한이 느슨하다라는 평가를 받고 있습니다. 대표적 소프트웨어로는 Node.js, jQuery, Ruby on Rails, X 윈도 시스템(X11) , 비주얼 스튜디오 코드등 이 있습니다. GPL(GNU General Public License) – 일반 공중 사용허가서 → 자유소프트웨어 재단(Free Software Foundation. FSF)에서 만든 라이선스 이 라이선스로 프로그램을 만들게 되면, 모든 파생된 프로그램 역시 같은 라이선스를 가져야 한다.(쉽게 말해 완전한 공유의 정신을 말함) 오해하면 안 되는 것은 GNU 프로그램이 공짜를 의미하는 것은 아니라는 점입니다. (개발자는 프로그램을 유료로 판매할 수도 있음) 그러나 다른 사람들이 원래의 프로그램을 고쳐서 사용하는 것 까지는 막아서는 안 된다는 의미입니다. BSD(Berkeley Software Distribution) BSD라이선스는 GPL과는 달리 소스 코드를 수정하거나 추가해도 소스를 공개해야 하는 의무는 없습니다. 대표적인 상업용 라이센스로는 Apple의 IOS와 Mac OS, 애플다윈, Tmax, 솔라리스 등이 있습니다. FreeBSD는 완전한 형태의 OS이며, 무료로 제공됨. → TrueOS, GhostBSD, 애플 다윈, DesktopBSD, MidnightBSD등 파생됨. openBSD(NetBSD에서 파생된 오픈소스 운영체제, 보안 쪽에 특화되어 개발되고 있습니다.) NetBSD(임베디드시스템이나 최신 및 구식의 하드웨어까지 사용할 수 있는 높은 이식성이 특징) TrueOS(FreeBSD에 기반한 유닉스계열 데스크톱 운영체제) MPL 라이선스는 Mozilla Public License로 넷스케이프의 웹브라우저 소스코드를 공개하기 위해 만들어진 라이선스입니다. 특징은 소스코드 라이선스와 실행파일의 라이선스를 분리되어 관리됩니다. 수정한 소스코드는 MPL로 공개하고 저작자에게 수정한 부분에 대해 알려야 하며, 실행파일은 독점 라이선스로 배포할 수 있습니다."
},

{
id:176,
number:"136-2",
q:"다음 중 MPL라이선스에 대한 설명으로 틀린 것은?",
c:["독점적 소프트웨어와의 결합이 가능하다.","MPL 소스 코드를 수정한 경우에 반드시 소스 코드를 공개해야 한다.","소스 코드를 재배포가 가능하다.","MPL 소스 코드와 다른 코드를 결합한 경우에 다른 소스 코드를 공개해야 한다."],
a:2,
explain:""
},

{
id:177,
number:"137",
q:"cal 명령 실행 시 1월1일을 기준으로 누적된 날짜 정보를 출력할 때 사용하는 옵션으로 알맞은 것은?",
c:["-a","-s","-j","-y"],
a:2,
explain:""
},

{
id:178,
number:"138",
q:"다음 리눅스 배포판 중 나머지 셋과 종류가 다른 것은?",
c:["CentOS","Scientific Linux","Oracle Linux","Linux Mint"],
a:3,
explain:"슬랙웨어계열 : SUSE 또는 OpenSUSE, Slax 또는 Slax OS, Vector Linux, DeLi Linux, Frugalware, Salix OS 레드햇 계열 : Redhat Enterprise Linux, CentOS, Fedora, AnNyung Linux(안녕), Oracle Enterprise Linux, Scientific Linux, 타이젠 데비안계열 : Debialn,우분투, 민트(Mint), Kali Linux, knoppix, crunchBang Linux, Steam OS, Damn Small Linux, elementary OS, 기린, 하모니카 등 맨드리바계열 : Open Mandriva, Mageia, PCLinuxOS 안드로이드계열 : Android, chrome OS, Remix OS, Polaris OS"
},

{
id:179,
number:"139-1",
q:"다음 중 시스템 시간을 변경하는 명령으로 알맞은 것은?",
c:["date","setterm","time","cal"],
a:0,
explain:"date명령어 뒤에 “월시간년도.초”의 형식으로 입력하면 시간 셋팅이 가능합니다. rdate 명령이나, ntpd, ntpdate 명령을 이용해서 시스템의 시간을 time서버와 동기화 할 수 있고 원하는 시간으로 변경도 가능합니다. 하지만 time서버와 연결이 되지 않는 환경이라면 date -s 명령어를 이용하여 수동으로 시간을 변경해 사용할 수도 있습니다. 예) date -s \"2023-11-01 13:42:00\" → 1101 13:42:00 KST 2022"
},

{
id:180,
number:"139-2",
q:"다음 (괄호) 안에 들어갈 내용으로 알맞은 것은?\n\n# date ( )\n\n2022 11 01",
c:["\"%Y %m %d\"","-\"%Y %m %d\"","+\"%Y %m %d\"","--\"%Y %m %d\""],
a:2,
explain:"date명령어는 시스템 시간과 날짜를 출력하거나 설정할 수 있습니다. + 를 사용하면 현재 시간과 날짜를 주어진 인수가 지시하ᅟᅳᆫ 형식으로 출력합니다. +가 없는 인수가 있다면, date는 시스템 시계를 주어진 시간과 날짜로 설정하게 됩니다. + \"%Y %m %d\"를 입력하게 되면 현재의 시간인 2022년 11월01일을 출력하게 됩니다. 대소문자이 구분은 다음과 같습니다. %는 문자를 표시한다는 의미 Y는 년도출력 y는 년도를 끝의 두글자만 출력합니다. M은 minute(분)을 의미하며, m은 월을 의미합니다. D는 %m/%d/%y 날짜 표현식이며, d는 월기준 일(day)을 의미합니다."
},

{
id:181,
number:"140",
q:"리눅스 파일 시스템에 대한 설명으로 틀린 것은?",
c:["계층적인 트리구조이다.","트리구조에는 제한이 있다.","최상단에 / 디렉토리가 있다.","네트워크를 이용하여 다른 시스템의 디스크와 파일에까지 확장할 수 있다."],
a:1,
explain:"리눅스 파일 시스템은 논리적으로 단계나 깊이에 제한이 없는 유연한 계층 구조를 가집니다. 디스크 용량과 커널의 설정 한도 내에서 사용자가 원하는 만큼 디렉터리 계층을 생성할 수 있습니다. 파일시스템은 로컬에 한정하여 설정 및 사용할 수 있습니다."
},

{
id:182,
number:"141",
q:"사용 중인 일부 디스크에 오류가 발생하더라도 정상적인 사용이 가능하게 하려할 때 선택하는 파일시스템 유형으로 알맞은 것은?",
c:["ext4","vfat","software RAID","Physical volume(LVM)"],
a:2,
explain:"리눅스시스템에서 지원되는 파일시스템은 ext, ext2, ext3, ext4, swap, xfs, iso9660, hpfs, ufs등이 있습니다. software RAID 여러 개의 디스크를 하나로 묶어 관리하는 기술입니다. 특히 RAID 1(미러링)이나 RAID 5 방식을 사용하면, 구성된 디스크 중 일부에 물리적 오류가 발생하더라도 데이터 손실 없이 정상적인 시스템 운영이 가능합니다. 저널링 파일시스템 : ext3, ext4, JFS, XFS, ReiserFS 사용목적 : 데이터의 복구가 용이하고 복구될 확률이 높음. vfat는 긴 이름의 디렉토리를 지원하는 타입으로 윈도우즈 타입의 파일시스템입니다. 여러 개의 디스크를 필요에 따라 용량을 나눠서 사용하는 방법으로는 RAID와 LVM이 있습니다. RAID (= 동적디스크) RAID(Redundant Array of Independent Disks 혹은 Redundant Array of Inexpensive Disks)는 여러 개의 하드 디스크에 일부 중복된 데이터를 나눠서 저장하는 기술입니다. 복수 배열 독립 디스크로도 부릅니다. RAID는 하드웨어 레이드와 소프트웨어 레이드로 나뉘는데 하드웨어는 컨트롤을 역할을 수행하는 하드웨어를 별도로 사용하는 것이고, 소프트웨어 레이드는 컨트롤을 소프트웨어로 하는 것을 말합니다. LVM(Logical Volume Manager)는 여러 개의 하드디스크를 합쳐서 한 개의 파일시스템으로 사용하는 것으로 필요에 따라 나누어 사용할 수 있습니다. LVM구성 순서 : PV(Physical Volume) → VG(Volume Group) → LV(Logical Volume)10G, 20G디스크 → 2개를 하나로(30G) → 하나의 디스크처럼 다시 나눠서 사용(15G, 15G) LVM은 사용 중인 볼륨 파티션이 데이터 이전 없이도 확장하거나 축소할 수 있습니다. Physical Volume(LVM)을 사용하여 디스크 오류가 발생하더라도 다른 디스크를 통해 계속 동작하게 설정할 수 있습니다."
},

{
id:183,
number:"141-1",
q:"다음  중 다수의 디스크나 파티션을 하나로 묶어서 구성하는 기술과 관련 있는 조합으로 알맞은 것은?",
c:["ext4         LVM","ext4         RAID","ext3         ext4","LVM         RAID"],
a:3,
explain:"여러 개의 디스크를 필요에 따라 용량을 나눠서 사용하는 방법으로는 RAID와 LVM이 있습니다. RAID (= 동적디스크) RAID(Redundant Array of Independent Disks 혹은 Redundant Array of Inexpensive Disks)는 여러 개의 하드 디스크에 일부 중복된 데이터를 나눠서 저장하는 기술입니다. 복수 배열 독립 디스크로도 부릅니다. RAID는 하드웨어 레이드와 소프트웨어 레이드로 나뉘는데 하드웨어는 컨트롤을 역할을 수행하는 하드웨어를 별도로 사용하는 것이고, 소프트웨어 레이드는 컨트롤을 소프트웨어로 하는 것을 말합니다. LVM(Logical Volume Manager)는 여러 개의 하드디스크를 합쳐서 한 개의 파일시스템으로 사용하는 것으로 필요에 따라 나누어 사용할 수 있습니다. LVM구성 순서 : PV(Physical Volume) → VG(Volume Group) → LV(Logical Volume)10G, 20G디스크 → 2개를 하나로(30G) → 하나의 디스크처럼 다시 나눠서 사용(15G, 15G) LVM은 사용 중인 볼륨 파티션이 데이터 이전 없이도 확장하거나 축소할 수 있습니다. Physical Volume(LVM)을 사용하여 디스크 오류가 발생하더라도 다른 디스크를 통해 계속 동작하게 설정할 수 있습니다."
},

{
id:184,
number:"142",
q:"다음 설명으로 알맞은 것은?\n\n시스템 충돌 시 시스템에서 정보를 수집하여 충돌 원인을 규명하는 자료를 제공한다. 이 기능을 사용하려면 리눅스 설치할 때에 해당 기능의 사용 여부와 물리적 메모리를 할당해야 한다.",
c:["kdump","PAM","kerberos","NIS"],
a:0,
explain:"네트워크 사용자 인증 사용 시스템은 NIS, LDAP, Kerberos등이 있습니다."
},

{
id:185,
number:"143",
q:"다음 중 네트워크 인터페이스를 설정 또는 확인하는 명령으로 알맞은 것은?",
c:["ifconfig","ipconfig","xconfig","iptable"],
a:0,
explain:"윈도우즈에서는 네트워크 인터페이스 환경설정 정보를 확인하는 명령어는 ipconfig이며, 리눅스시스템에서는 ifconfig를 사용합니다."
},

{
id:186,
number:"144",
q:"다음 중 uname 명령으로 커널 버전만 확인 할 때 사용하는 옵션으로 알맞은 것은?",
c:["-a","-r","-v","-s"],
a:1,
explain:"uname 시스템 정보를 표시해 주는 명령어 -a : 커널의 모든 정보를 표시 -r : 커널릴리즈 정보 표시(버전과 릴리즈만 표시) -v : 커널의 종합적인 정보 표시(배포된 날짜 및 종합 정보도 표시) -s : 커널명을 표시 ② -r (release) 커널의 릴리스 버전(버전 정보)만 깔끔하게 출력합니다. (예: 5.15.0-101-generic)"
}

];