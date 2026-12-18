.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1917 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1917 demo
grafico:
	./bin/ara1917 grafico assets/grafico.svg
serve:
	./bin/ara1917 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1917 grafico /tmp/ara1917-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1917-grafico-check.svg
	./bin/ara1917 demo > /dev/null
	./bin/ara1917 grill exemplo/grelha.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
