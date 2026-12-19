/* 天枢智控 Mac 3D 控制面板 · 纯前端在线交互演示层（模拟 5Hz 实车遥测与小天智能体回复） */
(function () {
  'use strict';

  var BASE_PREFIX = '/tianshu-console';
  var OLED_URL = BASE_PREFIX + '/oled3-preview.png';
  var CAM_URL = BASE_PREFIX + '/car-camera-demo.jpg';

  function nowIso() {
    return new Date().toISOString();
  }

  function makeEnvHistory() {
    var list = [];
    var now = Date.now();
    for (var i = 11; i >= 0; i--) {
      var ts = new Date(now - i * 30000).toISOString();
      var wave = Math.sin(i * 0.55);
      list.push({
        temperature_c: Number((22.6 + wave * 0.35).toFixed(2)),
        humidity_pct: Number((52.2 + Math.cos(i * 0.45) * 1.4).toFixed(1)),
        pm25_ugm3: Number((14 + (i % 3) * 0.8).toFixed(1)),
        co2_ppm: Math.round(528 + wave * 16),
        tvoc_ppb: Math.round(28 + (i % 4)),
        lux: Number((196 + Math.sin(i * 0.3) * 18).toFixed(1)),
        noise_db: Number((37.5 + (i % 3) * 0.6).toFixed(1)),
        timestamp: ts,
        source: 'aht20_edge_demo',
      });
    }
    return list;
  }

  var state = {
    voltage_mv: 8120,
    ultrasonic_mm: 385,
    distance_mm: 460,
    temp_c: 22.8,
    humidity_rh: 52.0,
    pan_deg: 0,
    tilt_deg: 0,
    preset: 'home',
    linear_x: 0,
    strafe_y: 0,
    angular_z: 0,
    led_state: 'satisfied',
    oled3_text: '小天互动 / 等你说话',
    oled3_mood: 'idle',
    last_reply: '你好，我是小天。当前为在线交互演示，可旋转查看 3D 实车或体验指令控制。',
    allow_chassis_motion: true,
    ir_tx_inverted: false,
    camera_source: 'car_camera',
    voice_enabled: true,
    history_count: 0,
    env_history: makeEnvHistory(),
    devices: [
      {
        device_id: 'light_main',
        name: '客厅主射灯',
        category: 'light',
        source: 'ir_edge',
        controllable: true,
        whitelisted: true,
        power_on: true,
        target_state: { power_on: true },
        reported_state: { power_on: true },
        fault_mode: 'normal',
        gimbal_preset: 'spotlight_up',
        note: '侧置 V1221 红外控制',
      },
      {
        device_id: 'lamp_desk',
        name: '桌面柔光台灯',
        category: 'lamp',
        source: 'ir_edge',
        controllable: true,
        whitelisted: true,
        power_on: false,
        target_state: {},
        reported_state: { power_on: false },
        fault_mode: 'normal',
        gimbal_preset: 'desk_lamp_low',
        note: '支持视觉核验前后帧对比',
      },
      {
        device_id: 'ac_main',
        name: '客厅空调',
        category: 'ac',
        source: 'ir_edge',
        controllable: true,
        whitelisted: true,
        power_on: false,
        target_state: {},
        reported_state: { power_on: false, temperature: 24 },
        fault_mode: 'normal',
        gimbal_preset: 'home',
        note: '联动 AHT20 温度核验',
      },
      {
        device_id: 'humidifier_main',
        name: '空气加湿器',
        category: 'humidifier',
        source: 'ir_edge',
        controllable: true,
        whitelisted: true,
        power_on: false,
        target_state: {},
        reported_state: { power_on: false },
        fault_mode: 'normal',
        gimbal_preset: 'home',
        note: '联动 AHT20 湿度核验',
      },
    ],
    memories: [
      {
        id: 'mem_project_intro',
        category: 'profile',
        category_label: '项目记忆',
        key: 'project_intro',
        content: '我叫小天，是《天枢智控》全无线多模态智能家居交互与执行核验机器人，获 2026 数智家电大赛特等奖（1/27）。',
        updated_at: '2026-12-18T12:00:00+08:00',
      },
      {
        id: 'mem_verify_rule',
        category: 'trait',
        category_label: '核心准则',
        key: 'verify_rule',
        content: '控制家电后必须用视觉画面或 AHT20 温湿度回读反向核验真实物理变化，拒绝把接口返回成功当作真实执行。',
        updated_at: '2026-12-18T12:05:00+08:00',
      },
    ],
    audit_chain: {
      valid: true,
      total_entries: 157,
      head_hash: 'c6f4709b4382db47e9af624266cd6dc0bbd1293e9348efd94129c8810f2a50a6',
      broken_index: null,
      detail: '链式防篡改核验通过（演示样例 157 条）',
    },
    ablation: {
      seed: 20261218,
      trials_per_group: 10,
      generated_at: '2026-12-18T10:20:00+08:00',
      dataset_type: 'offline_fault_simulation',
      stress_perturbations: false,
      groups: [
        {
          group: 'A_api_only',
          label: '仅信接口回执',
          total_trials: 10,
          accuracy_pct: 60,
          false_positive_rate_pct: 40,
          conflict_catch_rate_pct: 0,
          avg_latency_ms: 42,
          precision_pct: 60,
          recall_pct: 100,
          f1_pct: 75,
          abstention_rate_pct: 0,
          p95_latency_ms: 58,
        },
        {
          group: 'B_readback',
          label: '接口+状态回读',
          total_trials: 10,
          accuracy_pct: 70,
          false_positive_rate_pct: 30,
          conflict_catch_rate_pct: 25,
          avg_latency_ms: 118,
          precision_pct: 70,
          recall_pct: 100,
          f1_pct: 82.4,
          abstention_rate_pct: 0,
          p95_latency_ms: 150,
        },
        {
          group: 'C_vision',
          label: '视觉+传感物理核验',
          total_trials: 10,
          accuracy_pct: 100,
          false_positive_rate_pct: 0,
          conflict_catch_rate_pct: 100,
          avg_latency_ms: 436,
          precision_pct: 100,
          recall_pct: 100,
          f1_pct: 100,
          abstention_rate_pct: 0,
          p95_latency_ms: 540,
        },
      ],
    },
    active_run: null,
    recent_runs: [],
    motion_timer: null,
    led_timer: null,
  };

  function pulseLed(nextLed, revertMs) {
    if (state.led_timer) window.clearTimeout(state.led_timer);
    state.led_state = nextLed;
    if (revertMs) {
      state.led_timer = window.setTimeout(function () {
        state.led_state = 'satisfied';
      }, revertMs);
    }
  }

  function setTempMotion(lx, sy, az, durationMs) {
    if (state.motion_timer) window.clearTimeout(state.motion_timer);
    state.linear_x = lx;
    state.strafe_y = sy;
    state.angular_z = az;
    if (durationMs && (lx || sy || az)) {
      state.motion_timer = window.setTimeout(function () {
        state.linear_x = 0;
        state.strafe_y = 0;
        state.angular_z = 0;
      }, durationMs);
    }
  }

  function buildCarFrame() {
    var jitter = Math.round(Math.sin(Date.now() / 1600) * 18);
    var distJitter = Math.round(Math.cos(Date.now() / 1800) * 6);
    var motionActive =
      Math.abs(state.linear_x) > 0.01 ||
      Math.abs(state.strafe_y) > 0.01 ||
      Math.abs(state.angular_z) > 0.01;
    return {
      timestamp: nowIso(),
      connected: true,
      ch32_connected: true,
      health_state: 'ONLINE',
      voltage_mv: state.voltage_mv + jitter,
      ultrasonic_mm: state.ultrasonic_mm + distJitter,
      gimbal: {
        pan_deg: state.pan_deg,
        tilt_deg: state.tilt_deg,
        preset: state.preset,
      },
      motion: {
        linear_x: state.linear_x,
        strafe_y: state.strafe_y,
        angular_z: state.angular_z,
      },
      motion_active: motionActive,
      feedback: {
        led_state: state.led_state,
      },
      ir_ready: true,
      sensors: {
        temp_c: Number(state.temp_c.toFixed(1)),
        humidity_rh: Number(state.humidity_rh.toFixed(1)),
        sensor_present: true,
      },
      oled3_text: state.oled3_text,
      oled3_mood: state.oled3_mood,
      last_reply: state.last_reply,
    };
  }

  function buildCarTelemetry() {
    return {
      connected: true,
      mode: 'demo_simulation',
      voltage_mv: state.voltage_mv,
      distance_mm: state.distance_mm,
      ultrasonic_mm: state.ultrasonic_mm,
      motor_fault: 0,
      controller_fault: 0,
      motion_active:
        Math.abs(state.linear_x) > 0.01 ||
        Math.abs(state.strafe_y) > 0.01 ||
        Math.abs(state.angular_z) > 0.01,
      gimbal: {
        pan_deg: state.pan_deg,
        tilt_deg: state.tilt_deg,
        preset: state.preset,
      },
      env: {
        temp_c: Number(state.temp_c.toFixed(1)),
        humidity_rh: Number(state.humidity_rh.toFixed(1)),
        sensor_present: true,
      },
      led_state: state.led_state,
      ir_ready: true,
      last_error: '',
      health_state: 'ONLINE',
      degraded_to_fixed_cam: false,
      consecutive_failures: 0,
      brownout_count: 0,
      ch32_connected: true,
      ch32_telemetry_fresh: true,
      voltage_source: 'demo_5hz',
    };
  }

  function buildDashboard() {
    var latestEnv = {
      temperature_c: Number(state.temp_c.toFixed(2)),
      humidity_pct: Number(state.humidity_rh.toFixed(1)),
      pm25_ugm3: 14.2,
      co2_ppm: 530,
      tvoc_ppb: 28,
      lux: 198.0,
      noise_db: 37.8,
      timestamp: nowIso(),
      source: 'aht20_edge_demo',
    };
    return {
      mode: 'demo',
      camera_source: state.camera_source,
      lan_urls: ['https://panyuanhao.com/tianshu-console'],
      bark_configured: false,
      devices: state.devices,
      environment: latestEnv,
      environment_history: state.env_history.slice(-11).concat([latestEnv]),
      car: buildCarTelemetry(),
      active_run: state.active_run,
      recent_runs: state.recent_runs,
      repair_logs: [],
      probe_report: null,
      ablation: state.ablation,
      live_ablation: null,
      care_alerts: [],
      audit_chain: state.audit_chain,
      device_profiles: [],
      roi_calibrations: {},
    };
  }

  function buildChatStatus() {
    return {
      ollama_reachable: true,
      ollama_base_url: '本地边缘主机（演示模拟）',
      installed_models: ['qwen2.5vl:7b', 'qwen2.5:7b'],
      vision_models: ['qwen2.5vl:7b'],
      chat_models: ['qwen2.5vl:7b', 'qwen2.5:7b'],
      active_vlm_model: 'qwen2.5vl:7b',
      active_chat_model: 'qwen2.5:7b',
      dual_model_ready: true,
      selected_model: '',
      openai_configured: false,
      ready: true,
      probe_error: '',
      recommended_pull: '',
      history_count: state.history_count,
      memory_count: state.memories.length,
      tool_count: 14,
      allow_chassis_motion: state.allow_chassis_motion,
      lan_urls: ['https://panyuanhao.com/tianshu-console'],
    };
  }

  function buildRunState(sceneTitle, deviceId, headline, detail) {
    var id = 'demo_run_' + Date.now();
    var ts = nowIso();
    var run = {
      run_id: id,
      request_id: 'req_' + Date.now(),
      scene_id: deviceId || 'demo_scene',
      scene_title: sceneTitle || '物理态视觉核验',
      trigger_source: 'web_demo',
      verify_mode: 'C_vision',
      phase: 'completed',
      progress: 100,
      verdict: 'SATISFIED',
      headline: headline || '物理态核验通过（演示）',
      detail: detail || '已完成指令下发与物理变化核验，写入链式防篡改账本。',
      frame_seq: 190,
      retry_count: 0,
      bark_dispatched: false,
      bark_payload: null,
      steps: [
        {
          step_index: 0,
          device_id: deviceId || 'lamp_desk',
          action: 'turn_on',
          api_ok: true,
          api_message: '红外脉冲已发送',
          readback_ok: true,
          verdict: 'SATISFIED',
          reason: '视觉与传感回读均确认动作生效',
          evidence: null,
          repairs: [],
        },
      ],
      gimbal: { pan_deg: state.pan_deg, tilt_deg: state.tilt_deg, preset: state.preset },
      started_at: ts,
      updated_at: ts,
      chain_hash: 'c6f4709b4382',
      degraded_mode: false,
    };
    state.active_run = run;
    state.recent_runs = [run].concat(state.recent_runs).slice(0, 6);
    return run;
  }

  function jsonRes(obj, status) {
    return new Response(JSON.stringify(obj), {
      status: status || 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  function handleChat(body) {
    var msg = String((body && body.message) || '').trim();
    var reply = '';
    var toolTrace = [];
    var now = Date.now();
    pulseLed('thinking', 2400);
    state.oled3_mood = 'thinking';
    state.oled3_text = '小天思考中...';

    if (msg.indexOf('介绍') >= 0) {
      state.pan_deg = 0;
      state.tilt_deg = 12;
      state.preset = 'look_up';
      reply =
        '你好，我是小天，是《天枢智控》全无线多模态智能家居交互与执行核验机器人。整车基于 CH32V307 与裸装 ESP32-S3 双主控无线协同，控制家电后还会用云台视觉和 AHT20 温湿度反向核验是否真正执行，荣获 2026 数智家电大赛特等奖全场第一（1/27）。';
      toolTrace = [
        {
          step: 1,
          tool: 'get_car_telemetry',
          args: {},
          ok: true,
          summary: '电量 8.1V / 前距 ' + state.ultrasonic_mm + 'mm / 在线',
          duration_ms: 48,
        },
      ];
    } else if (msg.indexOf('转一圈') >= 0 || msg.indexOf('巡查') >= 0 || msg.indexOf('环视') >= 0) {
      setTempMotion(0, 0, 0.72, 1800);
      state.pan_deg = -28;
      state.tilt_deg = 8;
      window.setTimeout(function () {
        state.pan_deg = 28;
        window.setTimeout(function () {
          state.pan_deg = 0;
          state.tilt_deg = 0;
        }, 700);
      }, 700);
      reply =
        '收到，已驱动全向麦轮原地巡查一周（演示模拟）：当前室内温度 ' +
        state.temp_c.toFixed(1) +
        '°C、相对湿度 ' +
        state.humidity_rh.toFixed(1) +
        '%，前方净空 ' +
        state.ultrasonic_mm +
        'mm，未发现异常遮挡或高温告警。';
      toolTrace = [
        {
          step: 1,
          tool: 'patrol_and_check',
          args: { mode: 'spin_360' },
          ok: true,
          summary: '完成原地环视与超声避障采样',
          duration_ms: 1620,
        },
      ];
    } else if (msg.indexOf('空调') >= 0) {
      pulseLed('ir:ac_on', 1600);
      state.temp_c = 21.6;
      state.pan_deg = 16;
      state.tilt_deg = 18;
      state.devices.forEach(function (d) {
        if (d.device_id === 'ac_main') {
          d.power_on = true;
          d.reported_state = { power_on: true, temperature: 22 };
        }
      });
      reply =
        '已发送空调开启红外脉冲并完成物理核验（演示模拟）：云台视角确认指示灯点亮，AHT20 温度由 22.8°C 回落至 21.6°C，判定为 SATISFIED（物理一致），已写入链式账本。';
      toolTrace = [
        {
          step: 1,
          tool: 'send_ir_command',
          args: { command: 'ac_on' },
          ok: true,
          summary: '侧置 V1221 发射红外脉冲',
          duration_ms: 92,
        },
        {
          step: 2,
          tool: 'verify_appliance',
          args: { device: 'ac_main' },
          ok: true,
          summary: 'AHT20 降温趋势核验 -> SATISFIED',
          duration_ms: 420,
        },
      ];
    } else if (msg.indexOf('加湿') >= 0) {
      pulseLed('ir:humidifier_on', 1600);
      state.humidity_rh = 58.4;
      state.pan_deg = -14;
      state.tilt_deg = 10;
      state.devices.forEach(function (d) {
        if (d.device_id === 'humidifier_main') {
          d.power_on = true;
          d.reported_state = { power_on: true };
        }
      });
      reply =
        '已开启空气加湿器并完成湿度回读核验（演示模拟）：AHT20 相对湿度由 52.0% 上升至 58.4%（+6.4% RH），判定为 SATISFIED（物理一致）。';
      toolTrace = [
        {
          step: 1,
          tool: 'send_ir_command',
          args: { command: 'humidifier_on' },
          ok: true,
          summary: '发送加湿器控制信号',
          duration_ms: 88,
        },
        {
          step: 2,
          tool: 'verify_appliance',
          args: { device: 'humidifier_main' },
          ok: true,
          summary: '湿度 +6.4% RH -> SATISFIED',
          duration_ms: 410,
        },
      ];
    } else if (msg.indexOf('灯') >= 0) {
      pulseLed('ir:lamp_on', 1500);
      state.tilt_deg = 14;
      reply =
        '已向台灯发送侧置红外控制脉冲（演示模拟），并对比动作前后帧画面变化，确认物理发光响应一致（SATISFIED）。';
      toolTrace = [
        {
          step: 1,
          tool: 'verify_appliance',
          args: { device: 'lamp_desk' },
          ok: true,
          summary: '视觉前后帧变化核验 -> SATISFIED',
          duration_ms: 390,
        },
      ];
    } else {
      reply =
        '已收到你的指令“' +
        (msg || '查看车况') +
        '”。当前为在线交互演示模式（实时模拟 5Hz 遥测与 3D 实车联动）：电池 ' +
        (state.voltage_mv / 1000).toFixed(2) +
        'V、温度 ' +
        state.temp_c.toFixed(1) +
        '°C、湿度 ' +
        state.humidity_rh.toFixed(1) +
        '%，你可以试试左侧旋转查看 3D 小车或点击上方 4 条预设指令。';
      toolTrace = [
        {
          step: 1,
          tool: 'read_sensors',
          args: {},
          ok: true,
          summary: '读取 AHT20 与超声波实时快照',
          duration_ms: 36,
        },
      ];
    }

    state.history_count += 1;
    state.last_reply = reply;
    state.oled3_mood = 'chat';
    state.oled3_text = reply.slice(0, 18);

    return new Promise(function (resolve) {
      window.setTimeout(function () {
        if (state.led_state === 'thinking') state.led_state = 'satisfied';
        resolve(
          jsonRes({
            turn_id: 'turn_' + now,
            message: msg,
            reply: reply,
            backend: 'demo_simulation',
            agent_mode: 'multi_tool_demo',
            collaboration_mode: 'dual_model_demo',
            models_used: ['qwen2.5:7b', 'qwen2.5vl:7b'],
            used_vision: true,
            snapshot_url: CAM_URL,
            snapshots: [{ label: '演示实车视角', url: CAM_URL }],
            tool_trace: toolTrace,
            spoken: false,
            car_spoken: false,
            voice_target: (body && body.voice_target) || 'both',
            voice_route_note: '在线演示模式（仅文字回显，不外放声音）',
            memory_count: state.memories.length,
            oled3_preview_url: OLED_URL,
            latency_ms: 480,
            action_summary: toolTrace[0] ? toolTrace[0].summary : '已完成响应',
            action_verdict: 'SATISFIED',
          }),
        );
      }, 480);
    });
  }

  // Override fetch for /api/*
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var rawUrl = typeof input === 'string' ? input : (input && input.url) || '';
    var u;
    try {
      u = new URL(rawUrl, window.location.origin);
    } catch (e) {
      return origFetch(input, init);
    }
    var path = u.pathname;
    if (path.indexOf('/api/') !== 0) {
      return origFetch(input, init);
    }
    var method = ((init && init.method) || 'GET').toUpperCase();
    var body = null;
    if (init && init.body && typeof init.body === 'string') {
      try {
        body = JSON.parse(init.body);
      } catch (e) {
        body = null;
      }
    }

    if (path === '/api/health') {
      return Promise.resolve(
        jsonRes({
          ok: true,
          mode: 'demo',
          camera_source: state.camera_source,
          mock_603_reachable: true,
          lan_urls: ['https://panyuanhao.com/tianshu-console'],
          version: 'online-demo',
        }),
      );
    }
    if (path === '/api/dashboard') {
      return Promise.resolve(jsonRes(buildDashboard()));
    }
    if (path === '/api/chat/status') {
      return Promise.resolve(jsonRes(buildChatStatus()));
    }
    if (path === '/api/chat' && method === 'POST') {
      return handleChat(body);
    }
    if (path === '/api/chat/config' && method === 'POST') {
      return Promise.resolve(jsonRes(buildChatStatus()));
    }
    if (path === '/api/chat/reset' && method === 'POST') {
      state.history_count = 0;
      return Promise.resolve(jsonRes({ ok: true, history_count: 0 }));
    }
    if (path === '/api/bark/config') {
      return Promise.resolve(jsonRes({ configured: false, masked_url: '' }));
    }
    if (path === '/api/bark/test') {
      return Promise.resolve(jsonRes({ ok: true, detail: '在线演示模式跳过真机推送' }));
    }
    if (path === '/api/memory' && method === 'GET') {
      return Promise.resolve(jsonRes({ count: state.memories.length, items: state.memories }));
    }
    if (path === '/api/memory' && method === 'POST') {
      var item = {
        id: 'mem_' + Date.now(),
        category: (body && body.category) || 'note',
        category_label: '演示记忆',
        key: (body && body.key) || '',
        content: (body && body.content) || '',
        updated_at: nowIso(),
      };
      state.memories.push(item);
      return Promise.resolve(jsonRes({ ok: true, item: item, count: state.memories.length }));
    }
    if (path.indexOf('/api/memory/') === 0 && method === 'DELETE') {
      var delId = decodeURIComponent(path.slice('/api/memory/'.length));
      state.memories = state.memories.filter(function (m) {
        return m.id !== delId;
      });
      return Promise.resolve(jsonRes({ ok: true, count: state.memories.length }));
    }
    if (path === '/api/car/ir/bindings') {
      return Promise.resolve(
        jsonRes({
          ok: true,
          ir_tx_inverted: state.ir_tx_inverted,
          count: 8,
          bindings: {
            lamp_on: 'NVS 槽位 #1',
            lamp_off: 'NVS 槽位 #2',
            lamp_red: 'NVS 槽位 #3',
            lamp_blue: 'NVS 槽位 #4',
            lamp_white: 'NVS 槽位 #5',
            mode1: 'NVS 槽位 #6',
            mode2: 'NVS 槽位 #7',
            mode3: 'NVS 槽位 #8',
          },
        }),
      );
    }
    if (path === '/api/car/ir/polarity') {
      state.ir_tx_inverted = !!(body && body.inverted);
      return Promise.resolve(jsonRes({ ok: true, ir_tx_inverted: state.ir_tx_inverted }));
    }
    if (path === '/api/car/ir' && method === 'POST') {
      var cmd = (body && body.command) || 'lamp_on';
      pulseLed('ir:' + cmd, 1300);
      return Promise.resolve(
        jsonRes({ ok: true, transmitted: true, command: cmd, detail: '演示红外脉冲已触发' }),
      );
    }
    if (path === '/api/car/action' && method === 'POST') {
      var act = (body && body.action) || 'stop';
      var dur = (body && body.duration_ms) || 1200;
      var spd = (body && body.speed) || 0.55;
      if (act === 'forward') setTempMotion(spd, 0, 0, dur);
      else if (act === 'backward') setTempMotion(-spd, 0, 0, dur);
      else if (act === 'strafe_left') setTempMotion(0, spd, 0, dur);
      else if (act === 'strafe_right') setTempMotion(0, -spd, 0, dur);
      else if (act === 'turn_left') setTempMotion(0, 0, spd, dur);
      else if (act === 'turn_right') setTempMotion(0, 0, -spd, dur);
      else if (act === 'spin_360') setTempMotion(0, 0, 0.78, Math.max(dur, 1800));
      else setTempMotion(0, 0, 0, 0);
      return Promise.resolve(jsonRes(buildCarTelemetry()));
    }
    if (path === '/api/car/move' && method === 'POST') {
      setTempMotion(
        Number((body && body.linear_x) || 0),
        Number((body && body.strafe_y) || 0),
        Number((body && body.angular_z) || 0),
        1000,
      );
      return Promise.resolve(jsonRes(buildCarTelemetry()));
    }
    if (path === '/api/car/stop' || path === '/api/emergency/stop') {
      setTempMotion(0, 0, 0, 0);
      pulseLed('conflict', 900);
      return Promise.resolve(
        path === '/api/emergency/stop'
          ? jsonRes({ ok: true, stopped: true, detail: '演示急停已触发，四轮速度归零' })
          : jsonRes(buildCarTelemetry()),
      );
    }
    if (path === '/api/car/gimbal' && method === 'POST') {
      state.pan_deg = Number((body && body.pan_deg) || 0);
      state.tilt_deg = Number((body && body.tilt_deg) || 0);
      state.preset = (body && body.preset) || 'custom';
      return Promise.resolve(jsonRes(buildCarTelemetry()));
    }
    if (path === '/api/car/gimbal/preset' && method === 'POST') {
      var p = (body && body.preset) || 'home';
      state.preset = p;
      if (p === 'left') { state.pan_deg = -38; state.tilt_deg = 0; }
      else if (p === 'right') { state.pan_deg = 38; state.tilt_deg = 0; }
      else if (p === 'look_up' || p === 'spotlight_up') { state.pan_deg = 0; state.tilt_deg = 22; }
      else if (p === 'desk_lamp_low') { state.pan_deg = -12; state.tilt_deg = -14; }
      else { state.pan_deg = 0; state.tilt_deg = 0; }
      return Promise.resolve(jsonRes(buildCarTelemetry()));
    }
    if (path === '/api/car/oled3') {
      state.oled3_text = (body && body.text) || '小天互动 / 等你说话';
      state.oled3_mood = (body && body.mood) || 'chat';
      return Promise.resolve(jsonRes({ ok: true, preview_url: OLED_URL }));
    }
    if (path === '/api/car/speak') {
      return Promise.resolve(
        jsonRes({
          ok: true,
          host_spoken: false,
          car_phone: { ok: true, reason: '在线演示模式静默回显' },
        }),
      );
    }
    if (path === '/api/car/fault') {
      pulseLed('conflict', 1500);
      return Promise.resolve(jsonRes(buildCarTelemetry()));
    }
    if (path === '/api/robot/safety') {
      state.allow_chassis_motion = !!(body && body.allow_chassis_motion);
      return Promise.resolve(
        jsonRes({ ok: true, allow_chassis_motion: state.allow_chassis_motion }),
      );
    }
    if (path === '/api/robot/tools/execute') {
      var tool = (body && body.tool) || 'get_telemetry';
      if (tool === 'scan_surroundings') {
        state.pan_deg = -32;
        window.setTimeout(function () { state.pan_deg = 32; }, 500);
        window.setTimeout(function () { state.pan_deg = 0; }, 1100);
      }
      return Promise.resolve(
        jsonRes({
          ok: true,
          tool: tool,
          result: { status: 'demo_ok', voltage_mv: state.voltage_mv },
          snapshots: [{ label: '演示帧', url: CAM_URL }],
          duration_ms: 180,
        }),
      );
    }
    if (path === '/api/voice/config') {
      if (method === 'POST' && body) state.voice_enabled = !!body.enabled;
      return Promise.resolve(
        jsonRes({ enabled: state.voice_enabled, last_spoken: '', last_spoken_at: '' }),
      );
    }
    if (path === '/api/voice/speak') {
      return Promise.resolve(
        jsonRes({ ok: true, enabled: state.voice_enabled, last_spoken: (body && body.text) || '', last_spoken_at: nowIso() }),
      );
    }
    if (path === '/api/vision/source') {
      state.camera_source = (body && body.source) || 'car_camera';
      return Promise.resolve(jsonRes({ ok: true, source: state.camera_source }));
    }
    if (path === '/api/vision/calibration' || path.indexOf('/api/vision/calibration/') === 0) {
      if (method === 'GET') return Promise.resolve(jsonRes({ calibrations: {} }));
      return Promise.resolve(jsonRes({ ok: true }));
    }
    if (path === '/api/audit/verify') {
      return Promise.resolve(jsonRes(state.audit_chain));
    }
    if (path === '/api/care/alerts') {
      return Promise.resolve(jsonRes({ alerts: [] }));
    }
    if (path === '/api/care/simulate-env') {
      return Promise.resolve(jsonRes({ ok: true, alerts: [] }));
    }
    if (path.indexOf('/api/care/alerts/') === 0) {
      return Promise.resolve(jsonRes(buildRunState('康养联动核验', 'lamp_desk')));
    }
    if (path === '/api/devices/profiles' || path === '/api/devices/profiles/auto-bind') {
      return Promise.resolve(jsonRes({ profiles: [] }));
    }
    if (path.indexOf('/api/devices/') === 0 || path.indexOf('/api/scenes/') === 0 || path === '/api/intent') {
      pulseLed('ir:lamp_on', 1200);
      return Promise.resolve(jsonRes(buildRunState('家电控制与核验', 'lamp_desk')));
    }
    if (path === '/api/experiments/live-summary') {
      return Promise.resolve(jsonRes({ summary: null }));
    }
    if (path === '/api/experiments/ablation/run') {
      return Promise.resolve(jsonRes(state.ablation));
    }
    if (path === '/api/probe/run') {
      return Promise.resolve(jsonRes({ generated_at: nowIso(), results: [] }));
    }
    if (path === '/api/faults/inject') {
      return Promise.resolve(jsonRes({ ok: true }));
    }
    if (path.indexOf('/api/runs/') === 0) {
      return Promise.resolve(jsonRes(state.active_run || buildRunState('物理态核验', 'lamp_desk')));
    }

    return Promise.resolve(jsonRes({ ok: true, demo: true }));
  };

  // Override EventSource for /api/car/stream & /api/runs/*/events
  var OrigEventSource = window.EventSource;
  function DemoEventSource(url) {
    var self = this;
    self.url = String(url);
    self.readyState = 0;
    self.onopen = null;
    self.onmessage = null;
    self.onerror = null;
    self._listeners = {};
    self._timer = null;

    self.addEventListener = function (type, cb) {
      if (!self._listeners[type]) self._listeners[type] = [];
      self._listeners[type].push(cb);
    };
    self.removeEventListener = function (type, cb) {
      if (!self._listeners[type]) return;
      self._listeners[type] = self._listeners[type].filter(function (fn) {
        return fn !== cb;
      });
    };
    self.close = function () {
      self.readyState = 2;
      if (self._timer) {
        window.clearInterval(self._timer);
        self._timer = null;
      }
    };
    self._emit = function (type, dataObj) {
      if (self.readyState === 2) return;
      var ev = new MessageEvent(type, { data: JSON.stringify(dataObj) });
      var list = self._listeners[type] || [];
      for (var i = 0; i < list.length; i++) {
        try {
          list[i].call(self, ev);
        } catch (err) {}
      }
      if (type === 'message' && typeof self.onmessage === 'function') {
        try {
          self.onmessage(ev);
        } catch (err) {}
      }
    };

    window.setTimeout(function () {
      if (self.readyState === 2) return;
      self.readyState = 1;
      if (typeof self.onopen === 'function') {
        try {
          self.onopen(new Event('open'));
        } catch (err) {}
      }
      if (self.url.indexOf('/api/car/stream') >= 0) {
        self._emit('car', buildCarFrame());
        self._timer = window.setInterval(function () {
          self._emit('car', buildCarFrame());
        }, 200);
      } else if (self.url.indexOf('/api/runs/') >= 0) {
        var r = state.active_run || buildRunState('物理态核验', 'lamp_desk');
        self._emit('state', r);
        window.setTimeout(function () {
          self._emit('done', { ok: true });
          self.close();
        }, 300);
      }
    }, 30);
  }

  window.EventSource = function (url, opts) {
    var s = String(url || '');
    if (s.indexOf('/api/') === 0 || s.indexOf('/api/') > -1) {
      return new DemoEventSource(s);
    }
    return OrigEventSource ? new OrigEventSource(url, opts) : new DemoEventSource(s);
  };

  // Auto-enable 3D car rotation once React mounts + add subtle back pill
  window.addEventListener('DOMContentLoaded', function () {
    var tries = 0;
    var timer = window.setInterval(function () {
      tries += 1;
      var btn = document.querySelector('[data-testid="toggle-autorotate-btn"]');
      if (btn) {
        window.clearInterval(timer);
        if (!btn.className || btn.className.indexOf('cyan-400') === -1) {
          btn.click();
        }
      } else if (tries >= 30) {
        window.clearInterval(timer);
      }
    }, 200);

    var pill = document.createElement('a');
    pill.id = 'zhixing-demo-return-pill';
    pill.href = '/projects/tianshu-appliance/';
    pill.textContent = '← 返回知行空间 · 在线交互演示（模拟 5Hz 实车遥测）';
    pill.setAttribute(
      'style',
      [
        'position:fixed',
        'left:16px',
        'bottom:14px',
        'z-index:9999',
        'display:inline-flex',
        'align-items:center',
        'gap:6px',
        'padding:6px 12px',
        'border-radius:999px',
        'background:rgba(12,15,22,0.86)',
        'border:1px solid rgba(56,189,248,0.38)',
        'color:#e2f4ff',
        'font-size:11.5px',
        'font-weight:500',
        'text-decoration:none',
        'backdrop-filter:blur(10px)',
        'box-shadow:0 4px 16px rgba(0,0,0,0.45)',
        'font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',
      ].join(';'),
    );
    document.body.appendChild(pill);
  });
})();
