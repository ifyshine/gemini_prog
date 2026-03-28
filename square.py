def main():
    try:
        # 사용자로부터 숫자 입력 받기
        num = float(input("숫자를 입력하세요: "))
        
        # 제곱 계산
        result = num ** 2
        
        # 결과 출력
        print(f"{num}의 제곱은 {result}입니다.")
    except ValueError:
        print("오류: 유효한 숫자를 입력해 주세요.")

if __name__ == "__main__":
    main()
