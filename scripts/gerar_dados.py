"""
Script Python para gerar dados simulados do dashboard.
Gera metricas de vendas, usuarios, receita e desempenho.
Os dados sao exportados em formato JSON para uso pela API.
"""

import json
import random
import math
from datetime import datetime, timedelta

random.seed(42)

def gerar_dados_vendas_mensal():
    """Gera dados de vendas dos ultimos 12 meses"""
    meses = [
        "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
        "Jul", "Ago", "Set", "Out", "Nov", "Dez"
    ]
    
    base = 12000
    dados = []
    for i, mes in enumerate(meses):
        # Tendencia de crescimento com sazonalidade
        tendencia = base + (i * 800)
        sazonalidade = math.sin(i * math.pi / 6) * 2000
        aleatorio = random.randint(-1500, 1500)
        vendas = max(5000, int(tendencia + sazonalidade + aleatorio))
        meta = int(tendencia * 1.1)
        dados.append({
            "mes": mes,
            "vendas": vendas,
            "meta": meta,
            "lucro": int(vendas * random.uniform(0.25, 0.4))
        })
    return dados

def gerar_dados_trafego_semanal():
    """Gera dados de trafego web dos ultimos 7 dias"""
    dias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"]
    dados = []
    for dia in dias:
        visitantes = random.randint(2000, 8000)
        dados.append({
            "dia": dia,
            "visitantes": visitantes,
            "paginas_vistas": int(visitantes * random.uniform(2.5, 4.5)),
            "taxa_rejeicao": round(random.uniform(25, 55), 1)
        })
    return dados

def gerar_dados_produtos():
    """Gera dados de vendas por categoria de produto"""
    categorias = [
        {"nome": "Eletronicos", "cor": "var(--chart-1)"},
        {"nome": "Vestuario", "cor": "var(--chart-2)"},
        {"nome": "Alimentos", "cor": "var(--chart-3)"},
        {"nome": "Servicos", "cor": "var(--chart-4)"},
        {"nome": "Outros", "cor": "var(--chart-5)"},
    ]
    
    total = 100
    dados = []
    for i, cat in enumerate(categorias):
        if i == len(categorias) - 1:
            valor = total
        else:
            valor = random.randint(10, 35)
            total -= valor
        dados.append({
            "nome": cat["nome"],
            "valor": valor,
            "cor": cat["cor"]
        })
    return dados

def gerar_metricas_tempo_real():
    """Gera dados de metricas em tempo real (ultimas 24h, a cada hora)"""
    agora = datetime.now()
    dados = []
    for i in range(24):
        hora = agora - timedelta(hours=23-i)
        # Padrao de trafego: mais alto durante o horario comercial
        hora_do_dia = hora.hour
        fator = 1.0
        if 9 <= hora_do_dia <= 18:
            fator = 2.5
        elif 7 <= hora_do_dia <= 21:
            fator = 1.5
        
        requisicoes = int(random.randint(100, 500) * fator)
        dados.append({
            "hora": f"{hora.hour:02d}:00",
            "requisicoes": requisicoes,
            "latencia": round(random.uniform(45, 250) / fator, 1),
            "erros": random.randint(0, int(requisicoes * 0.02))
        })
    return dados

def gerar_kpis():
    """Gera indicadores-chave de desempenho"""
    return {
        "receita_total": 847250.00,
        "receita_variacao": 12.5,
        "usuarios_ativos": 24853,
        "usuarios_variacao": 8.3,
        "taxa_conversao": 3.42,
        "conversao_variacao": -0.8,
        "ticket_medio": 156.80,
        "ticket_variacao": 5.2,
        "pedidos_hoje": 1247,
        "pedidos_variacao": 15.3,
        "tempo_resposta_ms": 142,
        "tempo_variacao": -12.1,
    }

def gerar_atividades_recentes():
    """Gera lista de atividades recentes"""
    atividades = [
        {"tipo": "venda", "descricao": "Nova venda #4521 - R$ 1.250,00", "tempo": "2 min atras"},
        {"tipo": "usuario", "descricao": "Novo usuario registrado - Maria S.", "tempo": "5 min atras"},
        {"tipo": "alerta", "descricao": "Pico de trafego detectado - +45%", "tempo": "12 min atras"},
        {"tipo": "venda", "descricao": "Nova venda #4520 - R$ 830,00", "tempo": "18 min atras"},
        {"tipo": "sistema", "descricao": "Backup automatico concluido", "tempo": "25 min atras"},
        {"tipo": "usuario", "descricao": "Novo usuario registrado - Carlos R.", "tempo": "32 min atras"},
        {"tipo": "alerta", "descricao": "Estoque baixo - Produto SKU-892", "tempo": "45 min atras"},
        {"tipo": "venda", "descricao": "Nova venda #4519 - R$ 2.100,00", "tempo": "1h atras"},
    ]
    return atividades

def gerar_dados_servidores():
    """Gera dados de uso dos servidores"""
    return [
        {"nome": "Servidor 01", "cpu": round(random.uniform(35, 75), 1), "memoria": round(random.uniform(45, 85), 1), "disco": round(random.uniform(30, 70), 1), "status": "online"},
        {"nome": "Servidor 02", "cpu": round(random.uniform(20, 60), 1), "memoria": round(random.uniform(40, 80), 1), "disco": round(random.uniform(25, 65), 1), "status": "online"},
        {"nome": "Servidor 03", "cpu": round(random.uniform(50, 90), 1), "memoria": round(random.uniform(60, 95), 1), "disco": round(random.uniform(40, 80), 1), "status": "alerta"},
    ]

# Gerar todos os dados
dados_completos = {
    "vendas_mensal": gerar_dados_vendas_mensal(),
    "trafego_semanal": gerar_dados_trafego_semanal(),
    "produtos": gerar_dados_produtos(),
    "tempo_real": gerar_metricas_tempo_real(),
    "kpis": gerar_kpis(),
    "atividades": gerar_atividades_recentes(),
    "servidores": gerar_dados_servidores(),
    "atualizado_em": datetime.now().isoformat()
}

# Salvar dados em JSON
output_path = "/vercel/share/v0-project/app/data/dashboard-data.json"
import os
os.makedirs(os.path.dirname(output_path), exist_ok=True)

with open(output_path, "w", encoding="utf-8") as f:
    json.dump(dados_completos, f, ensure_ascii=False, indent=2)

print(f"Dados gerados com sucesso!")
print(f"Arquivo salvo em: {output_path}")
print(f"\nResumo dos dados:")
print(f"  - Vendas mensais: {len(dados_completos['vendas_mensal'])} meses")
print(f"  - Trafego semanal: {len(dados_completos['trafego_semanal'])} dias")
print(f"  - Categorias de produtos: {len(dados_completos['produtos'])}")
print(f"  - Metricas tempo real: {len(dados_completos['tempo_real'])} horas")
print(f"  - Atividades recentes: {len(dados_completos['atividades'])}")
print(f"  - Servidores: {len(dados_completos['servidores'])}")
print(f"\nKPIs:")
for k, v in dados_completos["kpis"].items():
    print(f"  - {k}: {v}")
